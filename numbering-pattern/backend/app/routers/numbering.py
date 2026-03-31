from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import NumPatMast, NumPatDetails, NumPatSeq, NumPatGenLog
from datetime import datetime

router = APIRouter(prefix="/api/numbering", tags=["Number Engine"])


def get_period_key(reset_policy: str) -> str:
    now = datetime.now()
    if reset_policy == "FY":
        year = now.year if now.month >= 4 else now.year - 1
        return f"{str(year)[2:]}-{str(year + 1)[2:]}"
    elif reset_policy == "YEAR":
        return str(now.year)
    elif reset_policy == "MONTH":
        return now.strftime("%Y%m")
    elif reset_policy == "DAY":
        return now.strftime("%Y%m%d")
    else:
        return "GLOBAL"


def get_next_sequence(
    db: Session,
    institution_id: str,
    num_pat_id: str,
    period_key: str,
    seq_start: int,
    seq_end: int,
    seq_step: int
) -> int:
    seq = db.query(NumPatSeq).filter(
        NumPatSeq.institution_id == institution_id,
        NumPatSeq.num_pat_id     == num_pat_id,
        NumPatSeq.period_key     == period_key
    ).with_for_update().first()

    if seq is None:
        seq = NumPatSeq(
            institution_id = institution_id,
            num_pat_id     = num_pat_id,
            period_key     = period_key,
            last_number    = seq_start
        )
        db.add(seq)
    else:
        seq.last_number += seq_step

    if seq.last_number > seq_end:
        raise HTTPException(
            status_code=400,
            detail=f"Sequence limit {seq_end} reached for pattern {num_pat_id}"
        )

    db.flush()
    return seq.last_number


# ── Generate Number ───────────────────────────────────────────
@router.get("/next/")
def generate_number(
    institution_id: str,
    pattern_id:     str,
    branch:         str = None,
    product:        str = None,
    generated_by:   str = None,
    db: Session = Depends(get_db)
):
    # 1. Fetch pattern
    pat = db.query(NumPatMast).filter(
        NumPatMast.num_pat_id     == pattern_id,
        NumPatMast.institution_id == institution_id,
        NumPatMast.status         == "ACTIVE"
    ).first()

    if pat is None:
        raise HTTPException(
            status_code=404,
            detail=f"Pattern '{pattern_id}' not found or is not ACTIVE"
        )

    # 2. Fetch tokens
    tokens = db.query(NumPatDetails).filter(
        NumPatDetails.num_pat_id     == pattern_id,
        NumPatDetails.num_pat_status != "DELETED"
    ).order_by(NumPatDetails.token_order).all()

    if not tokens:
        raise HTTPException(
            status_code=400,
            detail=f"No tokens configured for pattern '{pattern_id}'"
        )

    # 3. Build number token by token
    now        = datetime.now()
    result     = ""
    seq_num    = None
    period_key = None

    for token in tokens:
        tid = token.token_id.upper().strip()

        if tid == "PREFIX":
            result += token.token_value or ""
        elif tid == "SUFFIX":
            result += token.token_value or ""
        elif tid == "STATIC":
            result += token.token_value or ""
        elif tid == "SEQ":
            period_key = get_period_key(pat.reset_policy)
            seq_num    = get_next_sequence(
                db, institution_id, pattern_id,
                period_key, pat.seq_start,
                pat.seq_end, pat.seq_step
            )
            length  = token.seq_length or 5
            result += str(seq_num).zfill(length)
        elif tid == "YYYY":
            result += str(now.year)
        elif tid == "YY":
            result += str(now.year)[2:]
        elif tid == "MM":
            result += now.strftime("%m")
        elif tid == "DD":
            result += now.strftime("%d")
        elif tid == "FY":
            year    = now.year if now.month >= 4 else now.year - 1
            result += f"{str(year)[2:]}-{str(year + 1)[2:]}"
        elif tid == "BRANCH":
            if not branch:
                raise HTTPException(status_code=400, detail="This pattern needs 'branch' query param")
            result += branch
        elif tid == "PRODUCT":
            if not product:
                raise HTTPException(status_code=400, detail="This pattern needs 'product' query param")
            result += product

    # 4. Save to generation log
    log = NumPatGenLog(
        institution_id   = institution_id,
        num_pat_id       = pattern_id,
        generated_number = result,
        period_key       = period_key or "GLOBAL",
        sequence_number  = seq_num,
        generated_by     = generated_by or "system",
        branch           = branch,
        product          = product,
    )
    db.add(log)
    db.commit()

    return {
        "generated_number": result,
        "sequence_number":  seq_num,
        "period_key":       period_key or "GLOBAL",
    }


# ── Generation Log API ────────────────────────────────────────
@router.get("/log/")
def get_generation_log(
    institution_id: str,
    pattern_id:     str = None,
    period_key:     str = None,
    generated_by:   str = None,
    limit:          int = 100,
    db: Session = Depends(get_db)
):
    query = db.query(NumPatGenLog).filter(
        NumPatGenLog.institution_id == institution_id
    )
    if pattern_id:
        query = query.filter(NumPatGenLog.num_pat_id == pattern_id)
    if period_key:
        query = query.filter(NumPatGenLog.period_key == period_key)
    if generated_by:
        query = query.filter(NumPatGenLog.generated_by == generated_by)

    logs = query.order_by(NumPatGenLog.id.desc()).limit(limit).all()

    return [
        {
            "id":               l.id,
            "institution_id":   l.institution_id,
            "num_pat_id":       l.num_pat_id,
            "generated_number": l.generated_number,
            "period_key":       l.period_key,
            "sequence_number":  l.sequence_number,
            "generated_by":     l.generated_by,
            "branch":           l.branch,
            "product":          l.product,
            "generated_at":     l.generated_at.strftime("%Y-%m-%d %H:%M:%S") if l.generated_at else None,
        }
        for l in logs
    ]