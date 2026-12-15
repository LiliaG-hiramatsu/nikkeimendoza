import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navegacion, sitio } from '../data/sitio'

const claseLink = ({ isActive }) =>
  `relative py-1 text-sm font-medium transition-colors hover:text-rojo ${
    isActive ? 'text-rojo after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-rojo' : 'text-tinta'
  }`

export default function Header() {
  const [abierto, setAbierto] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setAbierto(false), [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-tinta/10 bg-papel/95 backdrop-blur">
      <div className="contenedor flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="flex items-center gap-3" aria-label={`${sitio.nombre}, inicio`}>
          <img src="/img/logo.jpg" alt="" className="h-10 w-10 rounded-full md:h-12 md:w-12" />
          <span className="font-serif text-base font-bold leading-tight md:text-lg">
            Nikkei Mendoza
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navegacion.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className={claseLink}>
                  {item.titulo}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 rounded p-2 md:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto(!abierto)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
            {abierto ? <path strokeLinecap="round" d="M6 18 18 6M6 6l12 12" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {abierto && (
        <nav id="menu-movil" aria-label="Principal" className="border-t border-tinta/10 md:hidden">
          <ul className="contenedor flex flex-col py-3">
            {navegacion.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `block py-3 text-base ${isActive ? 'font-semibold text-rojo' : 'text-tinta'}`}
                >
                  {item.titulo}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
