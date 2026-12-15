import { Link, useParams } from 'react-router-dom'
import { aFecha, buscarEvento, fechaLarga } from '../data/eventos'
import NotFound from './NotFound'

export default function DetalleEvento() {
  const { id } = useParams()
  const evento = buscarEvento(id)
  if (!evento) return <NotFound />

  const pasado = aFecha(evento.fechaFin ?? evento.fecha) < new Date(new Date().setHours(0, 0, 0, 0))
  const parrafos = evento.descripcion ? evento.descripcion.split(/\n\s*\n/) : []

  return (
    <article className="contenedor py-12 md:py-16">
      <Link to="/eventos" className="text-sm font-semibold text-rojo hover:underline">← Volver a eventos</Link>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div>
          <p className="etiqueta mb-3">{pasado ? 'Evento realizado' : 'Próximo evento'}</p>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">{evento.titulo}</h1>
          <dl className="mt-6 space-y-2 text-lg">
            <div className="flex gap-2"><dt className="font-semibold">Fecha:</dt><dd>{fechaLarga(evento)}</dd></div>
            {evento.hora && <div className="flex gap-2"><dt className="font-semibold">Hora:</dt><dd>{evento.hora} h</dd></div>}
            {evento.lugar && <div className="flex gap-2"><dt className="font-semibold">Lugar:</dt><dd>{evento.lugar}</dd></div>}
          </dl>
          <div className="mt-6 space-y-4 leading-relaxed text-piedra">
            {parrafos.length > 0
              ? parrafos.map((p, i) => <p key={i}>{p}</p>)
              : <p>Pronto vamos a sumar más información y fotos de este evento.</p>}
          </div>
        </div>
        {evento.imagen && (
          <img src={evento.imagen} alt="" className="w-full rounded-2xl object-cover" />
        )}
      </div>
    </article>
  )
}
