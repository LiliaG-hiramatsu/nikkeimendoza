/* eslint-disable react/prop-types */
export default function EncabezadoPagina({ etiqueta, titulo, bajada, imagen }) {
  return (
    <section className="border-b border-tinta/10 bg-arena">
      <div className={`contenedor grid items-center gap-8 py-12 md:py-16 ${imagen ? 'md:grid-cols-2' : ''}`}>
        <div>
          {etiqueta && <p className="etiqueta mb-3">{etiqueta}</p>}
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">{titulo}</h1>
          {bajada && <p className="mt-4 max-w-texto text-lg text-piedra">{bajada}</p>}
        </div>
        {imagen && (
          <img src={imagen} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm md:aspect-[3/2]" />
        )}
      </div>
    </section>
  )
}
