# =============================================================================
# members.py — Flight Club Signup Validation & Supabase Member Creation
# Called by: api.py (POST /members/signup) | Uses: models.Member + SQLAlchemy Session
# =============================================================================
from sqlalchemy.orm import Session
from models import Member
from fastapi import HTTPException
from pydantic import BaseModel

# Pydantic schema: defines & validates the exact JSON body expected from the signup form
class MemberSignUP(BaseModel):
    username: str
    password: str
    email: str
    confirm_email: str

# Validates email match, checks Supabase for duplicate emails, inserts the new Member row,
# and returns a welcome message along with the Postgres-generated member ID.
def join_flight_club(member: MemberSignUP,db: Session):
    if member.email != member.confirm_email:
        raise HTTPException(status_code=400,detail="Incorrect email.please enter your email address")

    # Query Supabase "members" table to make sure this email isn't already signed up
    existing = db.query(Member).filter(Member.email == member.email).first()
    new_member = Member(username=member.username,password=member.password,email=member.email)
    if existing :
        raise HTTPException(status_code=400,detail="Email already registered")
    else:
         db.add(new_member)       # Stage new row
         db.commit()              # Save permanently to Supabase Postgres
         db.refresh(new_member)   # Pull back the auto-generated `id` from Postgres
    return {"message":f"welcome to flight Club{new_member.username}!","id":new_member.id}


