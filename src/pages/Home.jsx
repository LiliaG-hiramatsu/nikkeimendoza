import { Link } from 'react-router-dom'
import { sitio } from '../data/sitio'
import { anteriores, proximos } from '../data/eventos'
import TarjetaEvento from '../components/TarjetaEvento'

const pilares = [
  {
    titulo: 'Cultura',
    texto: 'Promovemos la cultura japonesa en Mendoza con actividades sociales, culturales, deportivas, gastronómicas y artísticas.',
  },
  {
    titulo: 'Comunidad',
    texto: 'Reunimos a familias japonesas, descendientes y entusiastas, y fomentamos la confraternidad entre socios.',
  },
  {
    titulo: 'Vínculos',
    texto: 'Somos parte de la Federación de Asociaciones Nikkei en Argentina y trabajamos junto a otras comunidades del país.',
  },
]

export default function Home() {
  const lista = proximos()
  const hayProximos = lista.length > 0
  const destacados = (hayProximos ? lista : anteriores()).slice(0, 3)

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <picture>
          <source media="(min-width: 768px)" srcSet="/img/portada.jpg" />
          <img src="/img/portada-movil.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        </picture>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-tinta/85 via-tinta/60 to-tinta/20" />
        <div className="contenedor flex min-h-[75vh] flex-col justify-center py-20 text-white">
          <p className="mb-4 flex items-center gap-3 text-sm font-medium tracking-wide text-white/80">
            <span className="hinomaru" aria-hidden="true" /> Desde 2017 en Mendoza
          </p>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
            {sitio.nombre}
          </h1>
          <p className="mt-3 font-serif text-xl text-white/80 md:text-2xl" lang="ja">{sitio.nombreJapones}</p>
          <p className="mt-6 max-w-xl text-lg text-white/90">
            Reunimos a japoneses, descendientes de japoneses y entusiastas de la cultura japonesa en la región de Mendoza.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/eventos" className="boton-primario">Ver eventos</Link>
            <Link to="/sobre" className="boton border border-white/40 text-white hover:bg-white hover:text-tinta">Conocé la asociación</Link>
          </div>
        </div>
      </section>

      <section className="contenedor py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-3">
          {pilares.map((p) => (
            <div key={p.titulo}>
              <span className="hinomaru" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-bold">{p.titulo}</h2>
              <p className="mt-3 leading-relaxed text-piedra">{p.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-arena py-16 md:py-24">
        <div className="contenedor">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="etiqueta mb-2">Agenda</p>
              <h2 className="text-3xl font-bold md:text-4xl">
                {hayProximos ? 'Próximos eventos' : 'Últimos eventos'}
              </h2>
            </div>
            <Link to="/eventos" className="text-sm font-semibold text-rojo hover:underline">
              Ver todos →
            </Link>
          </div>
          {!hayProximos && (
            <p className="mt-4 max-w-texto text-piedra">
              Pronto vamos a publicar las próximas actividades. Mientras tanto, las novedades salen primero en nuestro{' '}
              <a href={sitio.redes[0].url} target="_blank" rel="noreferrer" className="font-semibold text-rojo hover:underline">Instagram</a>.
            </p>
          )}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destacados.map((e) => <TarjetaEvento key={e.id} evento={e} />)}
          </div>
        </div>
      </section>

      <section className="contenedor grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <img src="/img/comunidad.jpg" alt="Integrantes de la asociación con happi, frente a las banderas de Argentina y Japón" loading="lazy" className="w-full rounded-2xl object-cover" />
        <div>
          <p className="etiqueta mb-2">Sumate</p>
          <h2 className="text-3xl font-bold md:text-4xl">¿Querés participar?</h2>
          <p className="mt-4 leading-relaxed text-piedra">
            Las puertas están abiertas para familias nikkei y para quienes disfrutan de la cultura japonesa.
            Escribinos y te contamos cómo sumarte a las actividades.
          </p>
          <Link to="/contacto" className="boton-primario mt-6">Escribinos</Link>
        </div>
      </section>
    </>
  )
}
