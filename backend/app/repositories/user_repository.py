from sqlalchemy import update
from sqlalchemy.orm import Session

from app.interfaces.user_repository import IUserRepository
from app.models.user import User


class UserRepository(IUserRepository):
    def __init__(self, db: Session):
        self.db = db

    def update_name(self, user_id: int, name: str) -> bool:
        result = self.db.execute(
            update(User).where(User.id == user_id).values(name=name)
        )
        self.db.commit()
        return result.rowcount == 1
