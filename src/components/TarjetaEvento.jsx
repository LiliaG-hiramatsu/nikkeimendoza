/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom'
import { diaYMes, fechaLarga } from '../data/eventos'

export default function TarjetaEvento({ evento }) {
  const { dia, mes } = diaYMes(evento)
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-tinta/10 bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-[3/2] overflow-hidden bg-arena">
        {evento.imagen ? (
          <img src={evento.imagen} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="h-16 w-16 rounded-full bg-rojo/90" aria-hidden="true" />
          </div>
        )}
        <div className="absolute left-4 top-4 rounded-lg bg-white px-3 py-2 text-center leading-none shadow-sm" aria-hidden="true">
          <span className="block font-serif text-xl font-bold">{dia}</span>
          <span className="block text-[11px] font-semibold uppercase tracking-wide text-rojo">{mes}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold">
          <Link to={`/eventos/${evento.id}`} className="after:absolute after:inset-0">
            {evento.titulo}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-piedra">
          {fechaLarga(evento)}
          {evento.lugar && ` · ${evento.lugar}`}
        </p>
      </div>
    </article>
  )
}
