from datetime import datetime
from django.db import transaction
from .models import NumPatSeq, NumPatDetails, NumPatMaster


def get_period_key(reset_policy):
    now = datetime.now()

    if reset_policy == "FY":
        year = now.year
        return f"{year % 100}-{(year+1) % 100}"
    elif reset_policy == "YEAR":
        return str(now.year)
    elif reset_policy == "MONTH":
        return now.strftime("%Y%m")
    elif reset_policy == "DAY":
        return now.strftime("%Y%m%d")
    else:
        return "GLOBAL"


@transaction.atomic
def get_next_sequence(inst_id, pattern):
    period = get_period_key("FY")

    seq_obj, created = NumPatSeq.objects.select_for_update().get_or_create(
        institution_id=inst_id,
        num_pat=pattern,
        period_key=period,
        defaults={'last_number': pattern.seq_start - pattern.seq_step}
    )

    seq_obj.last_number += pattern.seq_step

    if seq_obj.last_number > pattern.seq_end:
        raise Exception("Sequence exceeded")

    seq_obj.save()
    return seq_obj.last_number


def generate_number(inst_id, pat_id, context={}):
    pattern = NumPatMaster.objects.get(num_pat_id=pat_id)

    tokens = NumPatDetails.objects.filter(
        num_pat=pattern
    ).order_by('token_order')

    output = ""

    for token in tokens:

        if token.token_id == "PREFIX":
            output += token.token_value or ""

        elif token.token_id == "SEQ":
            seq = get_next_sequence(inst_id, pattern)
            output += str(seq).zfill(token.seq_length)

        elif token.token_id == "YYYY":
            output += str(datetime.now().year)

        elif token.token_id == "YY":
            output += str(datetime.now().year)[-2:]

        elif token.token_id == "MM":
            output += datetime.now().strftime("%m")

        elif token.token_id == "DD":
            output += datetime.now().strftime("%d")

        elif token.token_id == "FY":
            year = datetime.now().year
            output += f"{year%100}-{(year+1)%100}"

        elif token.token_id == "BRANCH":
            output += context.get("branch", "")

        elif token.token_id == "PRODUCT":
            output += context.get("product", "")

        else:
            output += token.token_value or ""

    return output