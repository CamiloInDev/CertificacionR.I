import html
import smtplib
from email.message import EmailMessage
from app.config import settings
from app.models.forms import ContactForm, ComplaintForm

PRIVACY_NOTICE_HTML = (
    '<hr><p style="font-size:10px; color:gray;">'
    "Aviso de Privacidad y Confidencialidad La información contenida en este mensaje y sus anexos es "
    "confidencial y está dirigida exclusivamente a su destinatario. Si usted no es el destinatario original, "
    "por favor notifique al remitente y elimine este mensaje de inmediato."
    "En cumplimiento de la Política de Tratamiento de Datos Personales, le informamos que sus datos son "
    "tratados con la finalidad de gestionar nuestra relación comercial y administrativa. Usted puede ejercer "
    "sus derechos de conocimiento, actualización, rectificación y supresión de sus datos personales a través "
    "de nuestro canal oficial de atención: calidad@grupori.com. Consulte nuestra Política de Tratamiento de "
    "Datos Personales completa en nuestra recepción o en nuestro sitio web oficial.</p>"
)


def _esc(value: str) -> str:
    return html.escape(value).replace("\n", "<br>")


def send_contact_email(form: ContactForm) -> None:
    msg = EmailMessage()
    msg["Subject"] = f"Nuevo contacto de {form.nombre}"
    msg["From"] = settings.email_from
    msg["To"] = settings.email_to

    body = f"""
    <p>
    Nombre: {_esc(form.nombre)}<br>
    Email: {_esc(form.email)}<br>
    Teléfono: {_esc(form.telefono)}
    </p>
    <p>
    Mensaje:<br>
    {_esc(form.mensaje)}
    </p>
    {PRIVACY_NOTICE_HTML}
    """
    msg.set_content(body.strip(), subtype="html")

    _send(msg)


def send_complaint_email(form: ComplaintForm) -> None:
    tipo_label = "Queja" if form.tipo == "queja" else "Apelación"
    msg = EmailMessage()
    msg["Subject"] = f"Nueva {tipo_label} - {form.radicacion}"
    msg["From"] = settings.email_from
    msg["To"] = settings.email_to

    relacionado_label = form.otroRelacionado if form.relacionado == "otros" else form.relacionado

    body = f"""
    <p>
    Tipo: {_esc(tipo_label)}<br>
    Radicación: {_esc(form.radicacion)}<br>
    Nombre: {_esc(form.nombre)}<br>
    C.C./NIT: {_esc(form.cc)}<br>
    Email: {_esc(form.email)}<br>
    Teléfono: {_esc(form.telefono)}<br>
    Dirección: {_esc(form.direccion)}<br>
    Relacionado con: {_esc(relacionado_label)}
    </p>
    <p>
    Descripción:<br>
    {_esc(form.descripcion)}
    </p>
    {PRIVACY_NOTICE_HTML}
    """
    msg.set_content(body.strip(), subtype="html")

    _send(msg)


def _send(msg: EmailMessage) -> None:
    if not settings.smtp_user or not settings.smtp_password:
        print(f"[DEV] Email not sent (SMTP not configured): {msg['Subject']}")
        print(msg.get_content())
        return

    with smtplib.SMTP(settings.smtp_host, settings.smtp_port) as server:
        server.starttls()
        server.login(settings.smtp_user, settings.smtp_password)
        server.send_message(msg)
