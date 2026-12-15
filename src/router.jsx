import { createBrowserRouter } from 'react-router-dom'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import SobreNosotros from './pages/SobreNosotros'
import Eventos from './pages/Eventos'
import DetalleEvento from './pages/DetalleEvento'
import Cursos from './pages/Cursos'
import Contacto from './pages/Contacto'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'sobre', element: <SobreNosotros /> },
      { path: 'eventos', element: <Eventos /> },
      { path: 'eventos/:id', element: <DetalleEvento /> },
      { path: 'cursos', element: <Cursos /> },
      { path: 'contacto', element: <Contacto /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
