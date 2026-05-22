import { useState } from 'react'
import Clientes from './pages/Clientes'
import Ordenes from './pages/Ordenes'
import Facturacion from './pages/Facturacion'

function App() {
  const [pagina, setPagina] = useState('clientes')

  return (
    <div style={{ fontFamily: 'Arial', maxWidth: 700, margin: '40px auto', padding: '0 20px' }}>
      <h1>Ecommerce Test</h1>
      <nav style={{ display: 'flex', gap: 10, marginBottom: 30 }}>
        <button onClick={() => setPagina('clientes')}>Clientes</button>
        <button onClick={() => setPagina('ordenes')}>Órdenes</button>
        <button onClick={() => setPagina('facturacion')}>Facturación</button>
      </nav>

      {pagina === 'clientes' && <Clientes />}
      {pagina === 'ordenes' && <Ordenes />}
      {pagina === 'facturacion' && <Facturacion />}
    </div>
  )
}

export default App