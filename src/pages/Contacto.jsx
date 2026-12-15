import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import EncabezadoPagina from '../components/EncabezadoPagina'
import Icono from '../components/Iconos'
import { sitio } from '../data/sitio'

// Datos de EmailJS (la clave pública está pensada para usarse en el navegador).
const EMAILJS = {
  servicio: 'service_vzuw6bs',
  plantilla: 'template_v261zhr',
  clavePublica: 'oYHBrTg4lMJT0Y2NC',
}

const claseCampo = 'mt-1 w-full rounded-lg border border-tinta/20 bg-white px-4 py-3 text-base focus:border-rojo focus:outline-none focus:ring-2 focus:ring-rojo/20'

export default function Contacto() {
  const formulario = useRef(null)
  const [estado, setEstado] = useState('inicial') // inicial | enviando | enviado | error

  const enviar = async (evento) => {
    evento.preventDefault()
    setEstado('enviando')
    try {
      await emailjs.sendForm(EMAILJS.servicio, EMAILJS.plantilla, formulario.current, { publicKey: EMAILJS.clavePublica })
      setEstado('enviado')
      formulario.current.reset()
    } catch {
      setEstado('error')
    }
  }

  return (
    <>
      <EncabezadoPagina
        etiqueta="Contacto"
        titulo="Escribinos"
        bajada="¿Querés sumarte, proponer una actividad o tenés una consulta? Te respondemos a la brevedad."
      />

      <section className="contenedor grid gap-12 py-16 md:grid-cols-5">
        <aside className="md:col-span-2">
          <h2 className="text-2xl font-bold">Información</h2>
          <dl className="mt-6 space-y-4">
            {sitio.comision.map((p) => (
              <div key={p.cargo}>
                <dt className="text-sm font-semibold uppercase tracking-wide text-piedra">{p.cargo}</dt>
                <dd className="text-lg">{p.nombre}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-8 space-y-3">
            <li className="flex items-center gap-3">
              <Icono nombre="Ubicacion" className="h-5 w-5 text-rojo" />
              {sitio.ubicacion}
            </li>
            <li>
              <a href={sitio.whatsappLink} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-rojo">
                <Icono nombre="WhatsApp" className="h-5 w-5 text-rojo" />
                {sitio.whatsapp}
              </a>
            </li>
          </ul>
        </aside>

        <form ref={formulario} onSubmit={enviar} className="rounded-2xl border border-tinta/10 bg-white p-6 md:col-span-3 md:p-8">
          <div className="grid gap-5">
            <label className="block">
              <span className="text-sm font-semibold">Nombre y apellido</span>
              <input type="text" name="from_name" required autoComplete="name" className={claseCampo} />
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Correo electrónico</span>
              <input type="email" name="from_email" required autoComplete="email" className={claseCampo} />
            </label>
            <label className="block">
              <span className="text-sm font-semibold">Mensaje</span>
              <textarea name="message" required rows="6" maxLength={1000} className={claseCampo} />
            </label>
          </div>

          <button type="submit" disabled={estado === 'enviando'} className="boton-primario mt-6 w-full disabled:opacity-60 sm:w-auto">
            {estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}
          </button>

          <p role="status" aria-live="polite" className="mt-4 text-sm">
            {estado === 'enviado' && <span className="text-green-700">¡Gracias! Recibimos tu mensaje.</span>}
            {estado === 'error' && (
              <span className="text-rojo">
                No pudimos enviar el mensaje. Probá de nuevo o escribinos por WhatsApp.
              </span>
            )}
          </p>
        </form>
      </section>
    </>
  )
}
