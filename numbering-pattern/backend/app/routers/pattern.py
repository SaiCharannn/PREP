from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import NumPatMast
from app.schemas import PatternCreate, PatternUpdate, PatternOut
from typing import List

router = APIRouter(prefix="/api/patterns", tags=["PatternMaster"])


# API 1 — List all patterns for an institution

@router.get("/", response_model= List[PatternOut])
def list_patterns(institution_id: str, db: Session = Depends(get_db)):
  return db.query(NumPatMast).filter(
    NumPatMast.institution_id == institution_id,
    NumPatMast.status != "DELETED"
  ).all()

# API 2 — Create a new pattern
@router.post("/", response_model= PatternOut)
def create_pattern(data: PatternCreate, db: Session = Depends(get_db)):
  existing =  db.query(NumPatMast).filter(
    NumPatMast.num_pat_id == data.num_pat_id
  ).first()
  if existing:
    raise HTTPException(status_code=400, detail="Pattern ID already exists")
  pattern = NumPatMast(**data.model_dump())
  pattern.status = "ACTIVE"
  db.add(pattern)
  db.commit()
  db.refresh(pattern)
  return pattern

# API 3 — View one pattern

@router.get("/{num_pat_id}", response_model=PatternOut)
def view_pattern(num_pat_id: str, db: Session = Depends(get_db)):
  pattern = db.query(NumPatMast).filter(
    NumPatMast.num_pat_id == num_pat_id
  ).first()
  if not pattern:
    raise HTTPException(status_code=404, detail="Pattern not found")
  return pattern


# API 4 — Edit a pattern
@router.put("/{num_pat_id}", response_model= PatternOut)
def edit_pattern(num_pat_id: str, data: PatternUpdate, db: Session = Depends(get_db)):
  pattern = db.query(NumPatMast).filter(
    NumPatMast.num_pat_id == num_pat_id
  ).first()

  if not pattern:
    raise HTTPException(status_code=404, detail="Pattern not found")
  for field, value in data.model_dump(exclude_none = True).items():
    setattr(pattern,field,value)

  db.commit()
  db.refresh(pattern)
  return pattern



# API 5 — Delete (soft delete)

@router.delete("/{num_pat_id}")
def delete_pattern(num_pat_id: str, db:Session = Depends(get_db)):
  pattern = db.query(NumPatMast).filter(
    NumPatMast.num_pat_id == num_pat_id
  ).first()
  if not pattern:
    raise HTTPException(status_code=404, detail="Pattern not found")
  pattern.status = "DELETED"
  db.commit()
  return {"message":f"Pattern {num_pat_id} deleted"}


