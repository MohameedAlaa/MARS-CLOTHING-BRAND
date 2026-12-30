from pydantic import BaseModel, Field, field_validator

from app.schemas.common import Email, Name, Out


class Register(BaseModel):
    name: Name
    email: Email
    password: str = Field(min_length=8)

    @field_validator("password")
    @classmethod
    def fits_bcrypt(cls, value: str) -> str:
        if len(value.encode()) > 72:
            raise ValueError("Use a password of at most 72 bytes")
        return value


class Login(BaseModel):
    email: Email
    password: str = Field(max_length=200)


class RefreshRequest(BaseModel):
    refresh_token: str


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class UserOut(Out):
    name: str
    email: str
    is_admin: bool
