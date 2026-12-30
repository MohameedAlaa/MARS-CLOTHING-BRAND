"""Field types shared by the request bodies."""

import re
from typing import Annotated, Literal

from pydantic import AfterValidator, BaseModel, ConfigDict, EmailStr, StringConstraints

Department = Literal["men", "women"]
Layer = Literal["base", "mid", "outer", "bottoms", "dress"]
Status = Literal["placed", "shipped", "delivered", "cancelled"]


def text(low: int, high: int):
    return StringConstraints(strip_whitespace=True, min_length=low, max_length=high)


def egyptian_mobile(value: str) -> str:
    digits = re.sub(r"[\s\-()]", "", value.translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")))
    digits = re.sub(r"^(\+20|0020|20)(?=1)", "0", digits)
    if not re.fullmatch(r"01[0125][0-9]{8}", digits):
        raise ValueError("Enter an 11-digit Egyptian mobile number, like 01012345678")
    return digits


Name = Annotated[str, text(2, 80)]
Phone = Annotated[str, AfterValidator(egyptian_mobile)]
Email = Annotated[EmailStr, AfterValidator(str.lower)]


class Out(BaseModel):
    model_config = ConfigDict(from_attributes=True)
