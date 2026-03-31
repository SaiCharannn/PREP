from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import NumPatMaster, NumPatDetails, NumPatSeq
from .utils import generate_number


# ✅ CREATE PATTERN
@api_view(['POST'])
def create_pattern(request):
    data = request.data
    NumPatMaster.objects.create(**data)
    return Response({"message": "Pattern created"})


# ✅ GET ALL PATTERNS
@api_view(['GET'])
def list_patterns(request):
    inst = request.GET.get('institution_id')
    data = list(NumPatMaster.objects.filter(institution_id=inst).values())
    return Response(data)


# ✅ UPDATE PATTERN
@api_view(['PUT'])
def update_pattern(request, pat_id):
    obj = NumPatMaster.objects.get(num_pat_id=pat_id)
    for key, value in request.data.items():
        setattr(obj, key, value)
    obj.save()
    return Response({"message": "Pattern updated"})


# ✅ DELETE PATTERN
@api_view(['DELETE'])
def delete_pattern(request, pat_id):
    NumPatMaster.objects.filter(num_pat_id=pat_id).delete()
    return Response({"message": "Pattern deleted"})


# ✅ ADD TOKEN
@api_view(['POST'])
def add_token(request):
    data = request.data

    # ✅ check only one SEQ allowed
    if data.get('token_id') == 'SEQ':
        exists = NumPatDetails.objects.filter(
            num_pat_id=data.get('num_pat_id'),
            token_id='SEQ'
        ).exists()

        if exists:
            return Response({"error": "Only one SEQ allowed"}, status=400)

    pattern = NumPatMaster.objects.get(num_pat_id=data.get('num_pat_id'))

    NumPatDetails.objects.create(
        institution_id=data.get('institution_id'),
        num_pat=pattern,
        token_order=data.get('token_order'),
        token_id=data.get('token_id'),
        token_value=data.get('token_value'),
        seq_length=data.get('seq_length'),
        reset_policy=data.get('reset_policy')
    )

    return Response({"message": "Token added"})

# ✅ GET TOKENS
@api_view(['GET'])
def list_tokens(request):
    pat_id = request.GET.get('pattern_id')
    data = list(NumPatDetails.objects.filter(num_pat_id=pat_id).values())
    return Response(data)


# ✅ UPDATE TOKEN
@api_view(['PUT'])
def update_token(request, token_id):
    obj = NumPatDetails.objects.get(id=token_id)
    for key, value in request.data.items():
        setattr(obj, key, value)
    obj.save()
    return Response({"message": "Token updated"})


# ✅ DELETE TOKEN
@api_view(['DELETE'])
def delete_token(request, token_id):
    NumPatDetails.objects.filter(id=token_id).delete()
    return Response({"message": "Token deleted"})


# ✅ GENERATE NUMBER
@api_view(['GET'])
def get_next_number(request):
    inst = request.GET.get('institution_id')
    pat = request.GET.get('pattern_id')

    # ✅ check pattern active
    try:
        pattern = NumPatMaster.objects.get(num_pat_id=pat)
    except NumPatMaster.DoesNotExist:
        return Response({"error": "Pattern not found"}, status=404)

    if pattern.status != "ACTIVE":
        return Response({"error": "Pattern is inactive"}, status=400)

    number = generate_number(inst, pat)
    return Response({"generated_number": number})


# ✅ PREVIEW (no save)
@api_view(['GET'])
def preview_number(request):
    inst = request.GET.get('institution_id')
    pat = request.GET.get('pattern_id')
    number = generate_number(inst, pat)
    return Response({"preview_number": number})


# ✅ RESET SEQUENCE
@api_view(['POST'])
def reset_sequence(request):
    inst = request.data.get('institution_id')
    pat = request.data.get('pattern_id')

    NumPatSeq.objects.filter(institution_id=inst, num_pat_id=pat).delete()
    return Response({"message": "Sequence reset"})