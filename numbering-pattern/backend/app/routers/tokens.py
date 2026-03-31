from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import NumPatDetails
from app.schemas import TokenCreate, TokenUpdate, TokenOut
from typing import List

router = APIRouter(tags=["Pattern Tokens"])


# API 6 — List tokens of a pattern
@router.get("/api/patterns/{num_pat_id}/tokens/", response_model=List[TokenOut])
def list_tokens(num_pat_id: str, db: Session = Depends(get_db)):
    return db.query(NumPatDetails).filter(
        NumPatDetails.num_pat_id    == num_pat_id,
        NumPatDetails.num_pat_status != "DELETED"
    ).order_by(NumPatDetails.token_order).all()


# API 7 — Add a token to a pattern
@router.post("/api/patterns/{num_pat_id}/tokens/", response_model=TokenOut)
def add_token(num_pat_id: str, data: TokenCreate, db: Session = Depends(get_db)):
    token = NumPatDetails(**data.model_dump(), num_pat_id=num_pat_id)
    token.num_pat_status = "ACTIVE"
    db.add(token)
    db.commit()
    db.refresh(token)
    return token


# API 8 — Edit a token row
@router.put("/api/tokens/{token_id}", response_model=TokenOut)
def edit_token(token_id: int, data: TokenUpdate, db: Session = Depends(get_db)):
    token = db.query(NumPatDetails).filter(NumPatDetails.id == token_id).first()
    if not token:
        raise HTTPException(status_code=404, detail="Token not found")
    for field, value in data.model_dump(exclude_none=True).items():
        setattr(token, field, value)
    db.commit()
    db.refresh(token)
    return token


# API 9 — Delete a token row
@router.delete("/api/tokens/{token_id}")
def delete_token(token_id: int, db: Session = Depends(get_db)):
    token = db.query(NumPatDetails).filter(NumPatDetails.id == token_id).first()
    if not token:
        raise HTTPException(status_code=404, detail="Token not found")
    token.num_pat_status = "DELETED"
    db.commit()
    return {"message": f"Token {token_id} deleted"}