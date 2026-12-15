import { Link } from 'react-router-dom'
import EncabezadoPagina from '../components/EncabezadoPagina'

export default function Cursos() {
  return (
    <>
      <EncabezadoPagina
        etiqueta="Aprender"
        titulo="Cursos y talleres"
        bajada="Muy pronto vamos a publicar acá los cursos y talleres de la asociación."
        imagen="/img/cursos.jpg"
      />
      <section className="contenedor py-16 text-center">
        <p className="mx-auto max-w-texto text-lg text-piedra">
          Si te interesa participar o proponer un taller, escribinos y te avisamos cuando abran las inscripciones.
        </p>
        <Link to="/contacto" className="boton-primario mt-6">Escribinos</Link>
      </section>
    </>
  )
}
