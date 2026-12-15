import EncabezadoPagina from '../components/EncabezadoPagina'
import TarjetaEvento from '../components/TarjetaEvento'
import { anteriores, proximos } from '../data/eventos'
import { sitio } from '../data/sitio'

export default function Eventos() {
  const futuros = proximos()
  const pasados = anteriores()

  return (
    <>
      <EncabezadoPagina
        etiqueta="Agenda"
        titulo="Eventos"
        bajada="Ferias, celebraciones como Tanabata, exhibiciones y encuentros de familias."
        imagen="/img/eventos.jpg"
      />

      <section className="contenedor py-16">
        <h2 className="text-3xl font-bold">Próximos eventos</h2>
        {futuros.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {futuros.map((e) => <TarjetaEvento key={e.id} evento={e} />)}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-tinta/20 p-8 text-center">
            <p className="text-lg">Todavía no hay fechas confirmadas.</p>
            <p className="mt-2 text-piedra">
              Seguinos en{' '}
              <a href={sitio.redes[0].url} target="_blank" rel="noreferrer" className="font-semibold text-rojo hover:underline">Instagram</a>{' '}
              para enterarte primero.
            </p>
          </div>
        )}
      </section>

      {pasados.length > 0 && (
        <section className="border-t border-tinta/10 bg-arena py-16">
          <div className="contenedor">
            <h2 className="text-3xl font-bold">Eventos anteriores</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pasados.map((e) => <TarjetaEvento key={e.id} evento={e} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
