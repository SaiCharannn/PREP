from sqlalchemy import Column, String, BigInteger, Integer, TIMESTAMP
from sqlalchemy.sql import func
from app.database import Base


class NumPatMast(Base):
  __tablename__ = "num_pat_mast"
  num_pat_id = Column(String(30), primary_key=True)
  institution_id = Column(String(20))
  pattern_name = Column(String(100))
  remarks = Column(String(225))
  seq_start = Column(BigInteger)
  seq_end = Column(BigInteger)
  seq_step = Column(Integer)
  reset_policy = Column(String(20)) # FY / YEAR / MONTH / NEVER
  status  = Column(String(20), server_default="ACTIVE")
  created_by = Column(String(50))
  created_datetime = Column(TIMESTAMP, default=func.now())
  modified_by = Column(String(50)) 
  modified_datetime = Column(TIMESTAMP, onupdate=func.now())

class NumPatDetails(Base):
  __tablename__ = "num_pat_details"

  id = Column(Integer, primary_key=True, autoincrement=True)
  institution_id = Column(String(20))
  num_pat_id = Column(String(30))
  token_order = Column(Integer)
  token_id = Column(String(20)) # PREFIX / SEQ / FY / STATIC / YYYY etc.
  token_value = Column(String(100)) # INV, /, - etc. (null for dynamic tokens)
  seq_length = Column(Integer)  # only for SEQ token
  reset_policy = Column(String(20))
  num_pat_status = Column(String(20), server_default="ACTIVE")
  created_by = Column(String(50))
  created_datetime = Column(TIMESTAMP, default=func.now())
  modified_by = Column(String(50)) 
  modified_datetime = Column(TIMESTAMP, onupdate=func.now())

class NumPatSeq(Base):
  __tablename__ = "num_pat_seq"
  institution_id  = Column(String(20), primary_key=True)
  num_pat_id      = Column(String(30), primary_key=True)
  period_key      = Column(String(20), primary_key=True)  # 25-26 / 2026 / 202603 / GLOBAL
  last_number     = Column(BigInteger)

class NumPatGenLog(Base):
    __tablename__ = "num_pat_gen_log"

    id               = Column(Integer,     primary_key=True, autoincrement=True)
    institution_id   = Column(String(20))
    num_pat_id       = Column(String(30))
    generated_number = Column(String(100))
    period_key       = Column(String(20))
    sequence_number  = Column(BigInteger)
    generated_by     = Column(String(100))
    branch           = Column(String(50))   # store branch if used
    product          = Column(String(50))   # store product if used
    generated_at     = Column(TIMESTAMP, default=func.now())