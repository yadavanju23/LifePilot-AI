from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.repositories.user_repository import UserRepository
from app.schemas.user import UserCreate, UserLogin
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
)


class AuthService:

    @staticmethod
    def register(db: Session, user: UserCreate):

        existing_user = UserRepository.get_by_email(db, user.email)

        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )

        hashed_password = hash_password(user.password)

        return UserRepository.create(
            db=db,
            user=user,
            hashed_password=hashed_password
        )

    @staticmethod
    def login(db: Session, user: UserLogin):

        db_user = UserRepository.get_by_email(db, user.email)

        if not db_user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )

        if not verify_password(user.password, db_user.password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )

        token = create_access_token(
            data={
                "sub": db_user.email,
                "user_id": db_user.id
            }
        )

        return {
            "access_token": token,
            "token_type": "bearer"
        }