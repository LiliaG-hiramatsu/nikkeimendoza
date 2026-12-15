// Agenda de la asociación.
// Para sumar un evento, copiá un bloque y cambiá los datos.
// - fecha: año-mes-día (por ejemplo '2027-07-07'). Los eventos futuros aparecen solos en "Próximos".
// - imagen: archivo dentro de public/img (opcional).
// - descripcion: texto libre (opcional). Cada línea en blanco separa un párrafo.
export const eventos = [
  {
    id: 'feria-colectividades-2024',
    titulo: 'Feria de colectividades',
    fecha: '2024-10-12',
  },
  {
    id: 'feria-nikkei-julio-2024',
    titulo: 'Feria Nikkei',
    fecha: '2024-07-28',
  },
  {
    id: 'tanabata-2024',
    titulo: 'Tanabata',
    fecha: '2024-07-07',
    imagen: '/img/tanabata.jpg',
  },
  {
    id: 'feria-nikkei-junio-2024',
    titulo: 'Feria Nikkei',
    fecha: '2024-06-22',
    fechaFin: '2024-06-23',
  },
  {
    id: 'almuerzo-familias-2024',
    titulo: 'Almuerzo de familias',
    fecha: '2024-04-13',
    imagen: '/img/almuerzo-familias.jpg',
  },
  {
    id: 'taiko-bon-odori-2024',
    titulo: 'Exhibición de Taiko y Bon odori',
    fecha: '2024-04-06',
    hora: '20:30',
    lugar: 'Comedor universitario UNCuyo',
    imagen: '/img/taiko-2024.jpg',
    descripcion: 'Invita la Escuela de Karate Miyazato.',
  },
  {
    id: 'feria-parque-central-2024',
    titulo: 'Feria Parque Central',
    fecha: '2024-03-09',
    imagen: '/img/feria-parque-central.jpg',
  },
  {
    id: 'mendotaku-2023',
    titulo: 'Mendotaku',
    fecha: '2023-12-03',
    imagen: '/img/mendotaku-2023.jpg',
  },
  {
    id: 'tanabata-2023',
    titulo: 'Tanabata',
    fecha: '2023-07-07',
  },
]

const hoy = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

export const aFecha = (iso) => {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d)
}

export const proximos = () =>
  eventos
    .filter((e) => aFecha(e.fechaFin ?? e.fecha) >= hoy())
    .sort((a, b) => aFecha(a.fecha) - aFecha(b.fecha))

export const anteriores = () =>
  eventos
    .filter((e) => aFecha(e.fechaFin ?? e.fecha) < hoy())
    .sort((a, b) => aFecha(b.fecha) - aFecha(a.fecha))

export const buscarEvento = (id) => eventos.find((e) => e.id === id)

const formato = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long', year: 'numeric' })
const formatoCorto = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short' })

export const fechaLarga = (e) => {
  if (e.fechaFin) {
    const fin = aFecha(e.fechaFin)
    return `${aFecha(e.fecha).getDate()} y ${formato.format(fin)}`
  }
  return formato.format(aFecha(e.fecha))
}

export const diaYMes = (e) => {
  const f = aFecha(e.fecha)
  return { dia: f.getDate(), mes: formatoCorto.format(f).split(' ').pop().replace('.', '') }
}
