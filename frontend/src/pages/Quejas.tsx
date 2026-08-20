import { useState } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import client from '../api/client'

const NOMBRE_REGEX = /^[A-Za-zÀ-ÿ\s'.-]{2,100}$/
const CC_REGEX = /^[0-9]{4,15}-?[0-9Kk]?$/
const TELEFONO_REGEX = /^[0-9+\-\s]{7,20}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface FormData {
  tipo: string
  radicacion: string
  nombre: string
  cc: string
  email: string
  telefono: string
  direccion: string
  relacionado: string
  otroRelacionado: string
  descripcion: string
}

type FormErrors = Partial<Record<keyof FormData, string>>

const INITIAL_FORM: FormData = {
  tipo: '',
  radicacion: '',
  nombre: '',
  cc: '',
  email: '',
  telefono: '',
  direccion: '',
  relacionado: '',
  otroRelacionado: '',
  descripcion: '',
}

function validateField(field: keyof FormData, value: string, form: FormData): string {
  switch (field) {
    case 'tipo':
      return value ? '' : 'Selecciona el tipo de comunicación'
    case 'nombre':
      if (!value.trim()) return 'El nombre es obligatorio'
      if (!NOMBRE_REGEX.test(value.trim())) return 'Solo letras y espacios, entre 2 y 100 caracteres'
      return ''
    case 'cc':
      if (!value.trim()) return 'La C.C. o NIT es obligatoria'
      if (!CC_REGEX.test(value.trim())) return 'Solo números (puede incluir el dígito de verificación)'
      return ''
    case 'email':
      if (!value.trim()) return 'El correo es obligatorio'
      if (!EMAIL_REGEX.test(value.trim())) return 'Ingresa un correo electrónico válido'
      return ''
    case 'telefono':
      if (!value.trim()) return 'El teléfono es obligatorio'
      if (!TELEFONO_REGEX.test(value.trim())) return 'Solo números, entre 7 y 20 dígitos'
      return ''
    case 'direccion':
      return value.trim() ? '' : 'La dirección y ciudad son obligatorias'
    case 'otroRelacionado':
      if (form.relacionado === 'otros' && !value.trim()) return 'Indica con qué está relacionada'
      return ''
    case 'descripcion':
      if (!value.trim()) return 'La descripción es obligatoria'
      if (value.trim().length < 20) return `Faltan ${20 - value.trim().length} caracteres para el mínimo (20)`
      return ''
    default:
      return ''
  }
}

const REQUIRED_FIELDS: (keyof FormData)[] = [
  'tipo',
  'nombre',
  'cc',
  'email',
  'telefono',
  'direccion',
  'otroRelacionado',
  'descripcion',
]

export default function Quejas() {
  const [form, setForm] = useState<FormData>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({})
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const update = (field: keyof FormData, value: string) => {
    const nextForm = { ...form, [field]: value }
    setForm(nextForm)
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value, nextForm) }))
    }
  }

  const handleBlur = (field: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, form[field], form) }))
  }

  const fieldClass = (field: keyof FormData) =>
    `w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-secondary ${
      errors[field] ? 'border-red-500' : 'border-gray-300'
    }`

  const FieldError = ({ field }: { field: keyof FormData }) =>
    errors[field] ? <p className="text-red-600 text-xs mt-1">{errors[field]}</p> : null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')

    const nextErrors: FormErrors = {}
    for (const field of REQUIRED_FIELDS) {
      const msg = validateField(field, form[field], form)
      if (msg) nextErrors[field] = msg
    }
    setErrors(nextErrors)
    setTouched(Object.fromEntries(REQUIRED_FIELDS.map((f) => [f, true])))

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setSending(true)
    try {
      await client.post('/complaint', {
        tipo: form.tipo as 'queja' | 'apelacion',
        radicacion: form.radicacion,
        nombre: form.nombre,
        cc: form.cc,
        email: form.email,
        telefono: form.telefono,
        direccion: form.direccion,
        relacionado: form.relacionado,
        otroRelacionado: form.otroRelacionado,
        descripcion: form.descripcion,
      })
      setSent(true)
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 422) {
        const detail = err.response.data?.detail
        const firstMsg = Array.isArray(detail) ? detail[0]?.msg : undefined
        setSubmitError(firstMsg || 'Revisa los datos ingresados e intenta nuevamente.')
      } else {
        setSubmitError('Error al enviar. Intente nuevamente.')
      }
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-primary mb-4">Mensaje Enviado</h1>
        <p className="text-gray-600">Su queja o apelación ha sido recibida. Le daremos respuesta a la brevedad.</p>
      </div>
    )
  }

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Queja o Apelación</h1>
          <p className="text-gray-200 max-w-3xl">
            Con el objetivo de ofrecer un buen servicio y atención, ponemos a su disposición el presente formato
            para poder registrar, atender y solucionar toda queja o apelación que requiera exponer.
          </p>
        </div>
      </section>

      <motion.section
        className="max-w-2xl mx-auto px-4 py-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Código único de radicación</label>
            <input
              type="text"
              maxLength={50}
              value={form.radicacion}
              onChange={(e) => update('radicacion', e.target.value)}
              className={fieldClass('radicacion')}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de comunicación *</label>
            <select
              value={form.tipo}
              onChange={(e) => update('tipo', e.target.value)}
              onBlur={() => handleBlur('tipo')}
              className={fieldClass('tipo')}
            >
              <option value="">Seleccione una opción</option>
              <option value="queja">Queja - Expresión de insatisfacción sobre el desarrollo de las actividades</option>
              <option value="apelacion">Apelación - Solicitud de revisión en relación a una certificación</option>
            </select>
            <FieldError field="tipo" />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre *</label>
              <input
                type="text"
                maxLength={100}
                value={form.nombre}
                onChange={(e) => update('nombre', e.target.value)}
                onBlur={() => handleBlur('nombre')}
                className={fieldClass('nombre')}
              />
              <FieldError field="nombre" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">C.C. o NIT *</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={20}
                value={form.cc}
                onChange={(e) => update('cc', e.target.value)}
                onBlur={() => handleBlur('cc')}
                className={fieldClass('cc')}
              />
              <FieldError field="cc" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                className={fieldClass('email')}
              />
              <FieldError field="email" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono *</label>
              <input
                type="tel"
                inputMode="tel"
                maxLength={20}
                value={form.telefono}
                onChange={(e) => update('telefono', e.target.value)}
                onBlur={() => handleBlur('telefono')}
                className={fieldClass('telefono')}
              />
              <FieldError field="telefono" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Dirección y Ciudad *</label>
            <input
              type="text"
              maxLength={200}
              value={form.direccion}
              onChange={(e) => update('direccion', e.target.value)}
              onBlur={() => handleBlur('direccion')}
              className={fieldClass('direccion')}
            />
            <FieldError field="direccion" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Relacionada con</label>
            <select
              value={form.relacionado}
              onChange={(e) => update('relacionado', e.target.value)}
              className={fieldClass('relacionado')}
            >
              <option value="">Seleccione una opción</option>
              <option value="personas">Certificación de personas</option>
              <option value="equipos">Certificación de equipos</option>
              <option value="otros">Otros</option>
            </select>
          </div>

          {form.relacionado === 'otros' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Indique cual *</label>
              <input
                type="text"
                maxLength={200}
                value={form.otroRelacionado}
                onChange={(e) => update('otroRelacionado', e.target.value)}
                onBlur={() => handleBlur('otroRelacionado')}
                className={fieldClass('otroRelacionado')}
              />
              <FieldError field="otroRelacionado" />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descripción detallada *</label>
            <textarea
              rows={6}
              maxLength={5000}
              value={form.descripcion}
              onChange={(e) => update('descripcion', e.target.value)}
              onBlur={() => handleBlur('descripcion')}
              className={`${fieldClass('descripcion')} resize-y`}
            />
            <FieldError field="descripcion" />
            <p className="text-xs text-gray-500 mt-1">
              {form.descripcion.length}/5000 caracteres (mínimo 20)
            </p>
          </div>

          {submitError && <p className="text-red-600 text-sm">{submitError}</p>}

          <button
            type="submit"
            disabled={sending}
            className="bg-secondary text-primary font-semibold px-8 py-3 rounded hover:bg-secondary-light transition-colors disabled:opacity-50"
          >
            {sending ? 'Enviando...' : 'Enviar'}
          </button>
        </form>
      </motion.section>
    </div>
  )
}
