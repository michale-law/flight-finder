import json
import os
import smtplib
from email.message import EmailMessage
from dotenv import load_dotenv

import members

load_dotenv(override=True)

class MemberFlightNotifier:
    def __init__(self):
        self.sender = os.getenv("MY_EMAIL")
        self.password = os.getenv("MY_EMAIL_PASSWORD")
        print("Sender:", self.sender, "Password len:", len(self.password or ""))
        len(self.password or "")
    def send_email(self, deal):
        if not os.path.exists("members.json"):
            return
        with open(r"members.json", 'r') as f:
            members = json.load(f)

        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as connection:
            connection.login(self.sender,self.password)

            for member in members:
                Msg = EmailMessage()
                Msg["Subject"] = f"Flight Alert Deal: ${deal['Price']}!"
                Msg["From"] = self.sender
                Msg["To"] = member["email"]
                Msg.set_content(
                    f"Hi {member['username']},\n\n"
                    f"Deal found: {deal['Flight Name']} for ${deal['Price']}!"
                )
                connection.send_message(Msg)
    def MemberGather(self,deal):
          if deal["Price"] <= 400:
              self.send_email(deal)

