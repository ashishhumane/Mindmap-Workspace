from abc import ABC, abstractmethod


class IUserRepository(ABC):
    @abstractmethod
    def update_name(self, user_id: int, name: str) -> bool:
        pass
