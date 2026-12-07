from fastapi import Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.interfaces.user_repository import IUserRepository
from app.repositories.user_repository import UserRepository
from app.services.user_service import UserService


def get_user_repository(
    db: Session = Depends(get_db)
) -> IUserRepository:

    return UserRepository(db)


def get_user_service(
    repository: IUserRepository = Depends(get_user_repository)
) -> UserService:

    return UserService(repository)