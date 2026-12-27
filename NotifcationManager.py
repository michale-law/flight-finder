# =============================================================================
# NotifcationManager.py — Automated Gmail SMTP Deal Alerter
# Called by: api.py (GET /search-flights) | Reads subscribers from Supabase (models.Member)
# =============================================================================
import json
import os
import smtplib
from email.message import EmailMessage
from dotenv import load_dotenv
from models import Member

load_dotenv(override=True)

class MemberFlightNotifier:
    # Loads Gmail address and 16-char App Password from .env / Render environment variables
    def __init__(self):
        self.sender = os.getenv("MY_EMAIL")
        self.password = os.getenv("MY_EMAIL_PASSWORD")
        print("Sender:", self.sender, "Password len:", len(self.password or ""))
        len(self.password or "")

    # Queries all Flight Club subscribers from Supabase Postgres and sends each one
    # a personalized flight alert email via encrypted Gmail SMTP_SSL (port 465).
    def send_email(self, deal,db):
        member_list = db.query(Member).all()
        if not member_list:return

        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as connection:
            connection.login(self.sender,self.password)

            for member in member_list:
                Msg = EmailMessage()
                Msg["Subject"] = f"Flight Alert Deal: ${deal['Price']}!"
                Msg["From"] = self.sender
                Msg["To"] = member.email
                Msg.set_content(
                    f"Hi {member.username},\n\n"
                    f"Deal found: {deal['Flight Name']} for ${deal['Price']}!"
                )
                connection.send_message(Msg)

    # Price trigger gate: only fires email alerts when the cheapest flight is <= $400
    def MemberGather(self,deal,db):
          if deal["Price"] <= 400:
              self.send_email(deal,db)

