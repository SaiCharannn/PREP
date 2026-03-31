from pydantic import BaseModel
from typing import Optional


# ── Pattern Master ──────────────────────────────────────

class PatternCreate(BaseModel):
    institution_id: str
    num_pat_id:     str
    pattern_name:   str
    seq_start:      int
    seq_end:        int
    seq_step:       int
    reset_policy:   str   # FY / YEAR / MONTH / NEVER
    remarks:        Optional[str] = None


class PatternUpdate(BaseModel):
    pattern_name:   Optional[str] = None
    remarks:        Optional[str] = None
    status:         Optional[str] = None
    reset_policy:   Optional[str] = None
    seq_start:      Optional[int] = None
    seq_end:        Optional[int] = None
    seq_step:       Optional[int] = None


class PatternOut(BaseModel):
    num_pat_id:     str
    institution_id: str
    pattern_name:   str
    seq_start:      int
    seq_end:        int
    seq_step:       int
    reset_policy:   str
    status:         str
    remarks:        Optional[str] = None

    class Config:
        from_attributes = True


# ── Pattern Details (Tokens) ────────────────────────────

class TokenCreate(BaseModel):
    institution_id: str
    token_order:    int
    token_id:       str
    token_value:    Optional[str] = None
    seq_length:     Optional[int] = None
    reset_policy:   Optional[str] = None


class TokenUpdate(BaseModel):
    token_order:    Optional[int] = None
    token_value:    Optional[str] = None
    seq_length:     Optional[int] = None
    reset_policy:   Optional[str] = None


class TokenOut(BaseModel):
    id:             int
    num_pat_id:     str
    institution_id: str
    token_order:    int
    token_id:       str
    token_value:    Optional[str] = None
    seq_length:     Optional[int] = None

    class Config:
        from_attributes = True