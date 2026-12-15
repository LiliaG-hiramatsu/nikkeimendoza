import EncabezadoPagina from '../components/EncabezadoPagina'

const objetivos = [
  'Promover la cultura japonesa.',
  'Promover la confraternidad y bienestar de los socios.',
  'Fomentar el acercamiento de los residentes japoneses en la Provincia de Mendoza con la Embajada y con todos los habitantes de este país.',
  'Promover la relación con Nikkei de Argentina y otras asociaciones panamericanas.',
]

const hitos = [
  { anio: '1918', texto: 'Llegan los primeros inmigrantes japoneses a Mendoza, al sur y al norte de la provincia.' },
  { anio: '1938', texto: 'Se forma la Asociación Japonesa de Mendoza Sur.' },
  { anio: '1962', texto: 'Se funda la Colonia Andes, creada por JICA.' },
  { anio: '2017', texto: 'En diciembre nace la Asociación Nikkei Mendoza.' },
  { anio: '2021', texto: 'La asociación obtiene la personería jurídica.' },
]

export default function SobreNosotros() {
  return (
    <>
      <EncabezadoPagina
        etiqueta="Sobre nosotros"
        titulo="Asociación Civil Nikkei Mendoza"
        bajada="Una organización de la sociedad civil que reúne a japoneses, descendientes de japoneses y entusiastas de la cultura japonesa en la región de Mendoza."
        imagen="/img/almuerzo-familias.jpg"
      />

      <section className="contenedor py-16 md:py-20">
        <div className="mx-auto max-w-texto space-y-5 text-lg leading-relaxed">
          <p>
            Desde su inicio en diciembre de 2017, la asociación ha mantenido reuniones periódicas entre sus miembros,
            abordando tanto aspectos organizativos como oportunidades para que las familias se conozcan y disfruten juntas.
            Además, hemos tenido el privilegio de recibir a funcionarios de la Embajada del Japón en Argentina, así como de
            realizar visitas formales e informales.
          </p>
          <p>
            La Asociación Nikkei Mendoza es un miembro activo de la Federación de Asociaciones Nikkei en Argentina,
            con sede en Buenos Aires, lo que nos permite colaborar estrechamente con otras comunidades nikkei en todo el país.
          </p>
          <p>
            En 2021 obtuvimos la personería jurídica, un logro significativo que nos brinda mayor respaldo legal y nos
            permite realizar actividades con un marco formal. Recientemente alcanzamos otro hito importante al obtener
            nuestro CUIT, lo que nos permite realizar trámites y operaciones financieras de manera oficial.
          </p>
          <p>
            Estamos comprometidos con la promoción y preservación de la rica herencia cultural japonesa en Mendoza,
            y esperamos seguir creciendo y contribuyendo al fortalecimiento de los lazos entre nuestra comunidad y la
            sociedad en general.
          </p>
        </div>
      </section>

      <section className="bg-arena py-16 md:py-20">
        <div className="contenedor grid gap-12 md:grid-cols-2">
          <div>
            <p className="etiqueta mb-2">Qué buscamos</p>
            <h2 className="text-3xl font-bold">Objetivos de la asociación</h2>
            <ul className="mt-6 space-y-4">
              {objetivos.map((o) => (
                <li key={o} className="flex gap-3 leading-relaxed">
                  <span className="hinomaru mt-2 shrink-0" aria-hidden="true" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-piedra">
              Para lograr estos fines, la asociación realiza actividades sociales, culturales, deportivas, gastronómicas,
              artísticas y toda otra actividad que se enmarque en el calendario japonés-argentino.
            </p>
          </div>
          <div>
            <p className="etiqueta mb-2">Línea de tiempo</p>
            <h2 className="text-3xl font-bold">Algunos hitos</h2>
            <ol className="mt-6 border-l-2 border-rojo/30">
              {hitos.map((h) => (
                <li key={h.anio} className="relative pb-6 pl-6 last:pb-0">
                  <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-rojo" aria-hidden="true" />
                  <p className="font-serif text-xl font-bold">{h.anio}</p>
                  <p className="text-piedra">{h.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="contenedor py-16 md:py-20">
        <div className="mx-auto max-w-texto">
          <p className="etiqueta mb-2">Historia</p>
          <h2 className="text-3xl font-bold">Breve reseña de los inmigrantes japoneses en Mendoza</h2>
          <p className="mt-5 text-lg leading-relaxed">
            Hubo dos corrientes inmigratorias bien diferenciadas: las que vinieron antes de la Segunda Guerra Mundial
            y las que vinieron después.
          </p>

          <h3 className="mt-10 text-xl font-bold">Mendoza Sur (General Alvear y San Rafael)</h3>
          <div className="mt-3 space-y-4 leading-relaxed">
            <p>
              Seizo Hoshi, uno de los primeros inmigrantes, llegó en 1918. La primera asociación se formó en 1938, cuando
              llegaron la mayoría de los inmigrantes japoneses de la primera corriente. Se instalaron principalmente en
              Real del Padre y Alvear Oeste.
            </p>
            <p>
              La Colonia Andes, creada por JICA, se fundó alrededor de 1962. Se integraron japoneses que ya estaban en
              Argentina, con los que comenzaron a llegar luego.
            </p>
            <p>
              Por lo tanto, en el sur hubo dos grandes grupos: el primero llegó entre 1910 y 1920, y la Asociación Japonesa
              de Mendoza Sur se formó en 1938. El segundo grupo llegó después de la Segunda Guerra Mundial. Un pequeño grupo
              llegó a La Paz, en Mendoza, y luego se trasladó al sur.
            </p>
          </div>

          <h3 className="mt-10 text-xl font-bold">Mendoza Norte (Gran Mendoza)</h3>
          <p className="mt-3 leading-relaxed">
            El norte, es decir el Gran Mendoza o Zona Metropolitana, se formó con inmigrantes japoneses que llegaron también
            en 1918, principalmente de Okinawa, y se organizó aproximadamente en 1940.
          </p>

          <h3 className="mt-10 text-xl font-bold">La Asociación Nikkei Mendoza hoy</h3>
          <p className="mt-3 leading-relaxed">
            Las dos asociaciones que hubo dejaron de funcionar hace varias décadas. Actualmente nuestra asociación tiene su
            sede en el Gran Mendoza, con posibilidades de conformar subcomisiones en General Alvear y San Rafael. Entre los
            inmigrantes hay issei y descendientes nisei, sansei y yonsei.
          </p>
        </div>
      </section>
    </>
  )
}
