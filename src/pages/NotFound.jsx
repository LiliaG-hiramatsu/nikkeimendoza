import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="contenedor flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <span className="h-16 w-16 rounded-full bg-rojo" aria-hidden="true" />
      <h1 className="mt-6 text-3xl font-bold">No encontramos esta página</h1>
      <p className="mt-3 text-piedra">Puede que el enlace haya cambiado.</p>
      <Link to="/" className="boton-primario mt-6">Ir al inicio</Link>
    </section>
  )
}
