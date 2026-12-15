# Asociación Nikkei Mendoza

Sitio web de la Asociación Nikkei Mendoza. React + Vite + Tailwind CSS.

## Desarrollo

```bash
npm install
npm run dev
```

## Editar contenido

- **Eventos:** `src/data/eventos.js`. Los eventos con fecha futura aparecen solos en "Próximos".
- **Datos de contacto, comisión y redes:** `src/data/sitio.js`.
- **Imágenes:** `public/img/` (idealmente menos de 300 KB cada una).

## Publicación

Vercel publica automáticamente la rama `main`. El archivo `vercel.json` hace que los links directos (por ejemplo `/eventos`) funcionen.
