import { Link } from 'react-router-dom'
import { navegacion, sitio } from '../data/sitio'
import Icono from './Iconos'

export default function Footer() {
  return (
    <footer className="bg-tinta text-white/80">
      <div className="contenedor grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl font-bold text-white">{sitio.nombre}</p>
          <p className="mt-1 font-serif text-white/60" lang="ja">{sitio.nombreJapones}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Japoneses, descendientes y amigos de la cultura japonesa en Mendoza.
          </p>
        </div>

        <nav aria-label="Pie de página">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Secciones</p>
          <ul className="space-y-2 text-sm">
            {navegacion.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-white">{item.titulo}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Seguinos</p>
          <ul className="flex gap-3">
            {[...sitio.redes, { nombre: 'WhatsApp', url: sitio.whatsappLink }].map((red) => (
              <li key={red.nombre}>
                <a
                  href={red.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={red.nombre}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-rojo hover:bg-rojo hover:text-white"
                >
                  <Icono nombre={red.nombre} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="contenedor py-5 text-xs text-white/50">
          © {new Date().getFullYear()} {sitio.nombre}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
