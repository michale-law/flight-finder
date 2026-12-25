import json, os
from fastapi import HTTPException
from pydantic import BaseModel

class MemberSignUP(BaseModel):
    username: str
    password: str
    email: str
    confirm_email: str
 # im assuming im gonna have to import this to resolve the referecen or do i just need to call the app atgain?
def join_flight_club(member: MemberSignUP):
    if member.email !=member.confirm_email:
        raise HTTPException(status_code=400, detail="email do not match")
    if os.path.exists("members.json"):
        with open("members.json", "r") as f:
            members = json.load(f)
    else:
        members = []
    members.append({"username":member.username,"email":member.email,"confirm_email":member.confirm_email,"password":member.password})
    with open("members.json", "w") as f:
        json.dump(members, f, indent=1 )

    return{"message":f"welcome to flight Club{member.username}"}