import { useState } from 'react'
import api from '../api/axios'

function Facturacion() {
  const [idOrden, setIdOrden] = useState('')
  const [factura, setFactura] = useState(null)
  const [mensaje, setMensaje] = useState('')

  const handleGenerarFactura = async () => {
    try {
      const response = await api.post('/facturacion', { idOrden: parseInt(idOrden) })
      setFactura(response.data)
      setMensaje('')
    } catch (err) {
      setMensaje('Error al generar la factura.')
      setFactura(null)
    }
  }

  return (
    <div>
      <h2>Generar Factura</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 400 }}>
        <input
          placeholder="ID Orden"
          value={idOrden}
          onChange={e => setIdOrden(e.target.value)}
        />
        <button onClick={handleGenerarFactura}>Generar Factura</button>
        {mensaje && <p>{mensaje}</p>}
      </div>

      {factura && (
        <div style={{ marginTop: 30, border: '1px solid #ccc', padding: 20, maxWidth: 500 }}>
          <h3>Preview de Factura</h3>
          <p><strong>Numeración:</strong> {factura.numeracion}</p>
          <p><strong>Cliente:</strong> {factura.nombreCliente}</p>
          <p><strong>Orden:</strong> #{factura.idOrden}</p>
          <p><strong>Fecha:</strong> {new Date(factura.fechaCreacion).toLocaleDateString()}</p>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 15 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #ccc' }}>
                <th style={{ textAlign: 'left' }}>Producto</th>
                <th>Cantidad</th>
                <th>Precio Unit.</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {factura.detalles.map((d, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                  <td>{d.nombreProducto}</td>
                  <td style={{ textAlign: 'center' }}>{d.cantidad}</td>
                  <td style={{ textAlign: 'center' }}>${d.precioUnitario.toFixed(2)}</td>
                  <td style={{ textAlign: 'center' }}>${d.subtotal.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ textAlign: 'right', marginTop: 15 }}>
            Total: ${factura.total.toFixed(2)}
          </h3>
        </div>
      )}
    </div>
  )
}

export default Facturacion