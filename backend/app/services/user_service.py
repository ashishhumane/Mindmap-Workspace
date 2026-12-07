from app.exceptions.custom_exceptions import UserNotFoundException
from app.interfaces.user_repository import IUserRepository
from app.schemas.auth_schema import AuthenticatedUser
from app.schemas.user_schema import UserProfileUpdate


class UserService:
    def __init__(self, repository: IUserRepository):
        self.repository = repository

    def update_profile(
        self, user: AuthenticatedUser, profile: UserProfileUpdate,
    ) -> AuthenticatedUser:
        if not self.repository.update_name(user.id, profile.name):
            raise UserNotFoundException("User profile not found")
        return user.model_copy(update={"name": profile.name})
