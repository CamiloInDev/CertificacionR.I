import re

from pydantic import BaseModel, EmailStr, Field, field_validator
from typing import Literal

NOMBRE_PATTERN = re.compile(r"^[A-Za-zÀ-ÿ\s'.-]+$")
CC_PATTERN = re.compile(r"^[0-9]{4,15}-?[0-9Kk]?$")
TELEFONO_PATTERN = re.compile(r"^[0-9+\-\s]{7,20}$")


class ContactForm(BaseModel):
    nombre: str = Field(..., min_length=2, max_length=100, description="Nombre completo")
    email: EmailStr = Field(..., description="Correo electrónico")
    telefono: str = Field("", max_length=20, description="Teléfono de contacto")
    mensaje: str = Field(..., min_length=10, max_length=2000, description="Mensaje")

    @field_validator("nombre")
    @classmethod
    def validar_nombre(cls, v: str) -> str:
        v = v.strip()
        if not NOMBRE_PATTERN.match(v):
            raise ValueError("El nombre solo puede contener letras y espacios")
        return v

    @field_validator("telefono")
    @classmethod
    def validar_telefono(cls, v: str) -> str:
        v = v.strip()
        if v and not TELEFONO_PATTERN.match(v):
            raise ValueError("El teléfono solo puede contener números")
        return v


class ComplaintForm(BaseModel):
    tipo: Literal["queja", "apelacion"] = Field(..., description="Tipo de comunicación")
    radicacion: str = Field("", max_length=50, description="Código de radicación")
    nombre: str = Field(..., min_length=2, max_length=100)
    cc: str = Field(..., min_length=4, max_length=20, description="Cédula o NIT")
    email: EmailStr
    telefono: str = Field(..., min_length=7, max_length=20)
    direccion: str = Field(..., min_length=1, max_length=200)
    relacionado: str = Field("", max_length=50)
    otroRelacionado: str = Field("", max_length=200)
    descripcion: str = Field(..., min_length=20, max_length=5000, description="Descripción detallada")

    @field_validator("nombre")
    @classmethod
    def validar_nombre(cls, v: str) -> str:
        v = v.strip()
        if not NOMBRE_PATTERN.match(v):
            raise ValueError("El nombre solo puede contener letras y espacios")
        return v

    @field_validator("cc")
    @classmethod
    def validar_cc(cls, v: str) -> str:
        v = v.strip()
        if not CC_PATTERN.match(v):
            raise ValueError("La C.C. o NIT debe contener solo números")
        return v

    @field_validator("telefono")
    @classmethod
    def validar_telefono(cls, v: str) -> str:
        v = v.strip()
        if not TELEFONO_PATTERN.match(v):
            raise ValueError("El teléfono solo puede contener números")
        return v


class ContactResponse(BaseModel):
    message: str = "Mensaje enviado correctamente"
