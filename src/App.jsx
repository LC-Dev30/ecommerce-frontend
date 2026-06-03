import { useState } from 'react'
import Login from './pages/Login'
import Clientes from './pages/Clientes'
import Ordenes from './pages/Ordenes'
import Facturacion from './pages/Facturacion'

function App() {
  const [pagina, setPagina] = useState('clientes')
  const [autenticado, setAutenticado] = useState(!!localStorage.getItem('token'))

  const handleLogin = () => setAutenticado(true)

  const handleLogout = () => {

    const ask = confirm('Estas seguro?')

    if (!ask)
      return;

    localStorage.removeItem('token')
    setAutenticado(false)
  }

  if (!autenticado) return <Login onLogin={handleLogin} />

  return (
    <div style={{ fontFamily: 'Arial', maxWidth: 700, margin: '40px auto', padding: '0 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Ecommerce Management</h1>
      </div>
      <nav style={{ display: 'flex', gap: 10, marginBottom: 30 }}>
        <button onClick={() => setPagina('clientes')}>Clientes</button>
        <button onClick={() => setPagina('ordenes')}>Órdenes</button>
        <button onClick={() => setPagina('facturacion')}>Facturación</button>
        <button className='button_close_section' onClick={handleLogout}>Cerrar sesión</button>
      </nav>

      {pagina === 'clientes' && <Clientes />}
      {pagina === 'ordenes' && <Ordenes />}
      {pagina === 'facturacion' && <Facturacion />}
    </div>
  )
}

export default App