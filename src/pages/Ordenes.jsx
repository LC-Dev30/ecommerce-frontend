import { useState } from 'react'
import api from '../api/axios'

function Ordenes() {
  const [idCliente, setIdCliente] = useState('')
  const [detalles, setDetalles] = useState([
    { idProducto: '', cantidad: '' },
    { idProducto: '', cantidad: '' }
  ])
  const [idDetalle, setIdDetalle] = useState('')
  const [nuevaCantidad, setNuevaCantidad] = useState('')
  const [idDetalleEliminar, setIdDetalleEliminar] = useState('')
  const [mensaje, setMensaje] = useState('')

  const handleDetalleChange = (index, field, value) => {
    const nuevos = [...detalles]
    nuevos[index][field] = value
    setDetalles(nuevos)
  }

  const agregarProducto = () => {
    setDetalles([...detalles, { idProducto: '', cantidad: '' }])
  }

  const handleCrearOrden = async () => {
    try {
      const body = {
        idCliente: parseInt(idCliente),
        detalles: detalles.map(d => ({
          idProducto: parseInt(d.idProducto),
          cantidad: parseInt(d.cantidad)
        }))
      }
      await api.post('/ordenes', body)
      setMensaje('Orden creada correctamente.')
    } catch (err) {
      setMensaje('Error al crear la orden.')
    }
  }

  const handleActualizarCantidad = async () => {
    try {
      await api.patch(`/ordenes/detalle/${idDetalle}/cantidad`, {
        nuevaCantidad: parseInt(nuevaCantidad)
      })
      setMensaje('Cantidad actualizada correctamente.')
    } catch (err) {
      setMensaje('Error al actualizar la cantidad.')
    }
  }

  const handleEliminarDetalle = async () => {
    try {
      await api.delete(`/ordenes/detalle/${idDetalleEliminar}`)
      setMensaje('Ítem eliminado correctamente.')
    } catch (err) {
      setMensaje('Error al eliminar el ítem.')
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>

      {/* Crear Orden */}
      <div>
        <h2>Crear Orden</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 400 }}>
          <input
            placeholder="ID Cliente"
            value={idCliente}
            onChange={e => setIdCliente(e.target.value)}
          />
          {detalles.map((d, i) => (
            <div key={i} style={{ display: 'flex', gap: 10 }}>
              <input
                placeholder="ID Producto"
                value={d.idProducto}
                onChange={e => handleDetalleChange(i, 'idProducto', e.target.value)}
              />
              <input
                placeholder="Cantidad"
                value={d.cantidad}
                onChange={e => handleDetalleChange(i, 'cantidad', e.target.value)}
              />
            </div>
          ))}
          <button onClick={agregarProducto}>+ Agregar producto</button>
          <button onClick={handleCrearOrden}>Crear Orden</button>
        </div>
      </div>

      {/* Actualizar Cantidad */}
      <div>
        <h2>Actualizar Cantidad de Ítem</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 400 }}>
          <input
            placeholder="ID Detalle"
            value={idDetalle}
            onChange={e => setIdDetalle(e.target.value)}
          />
          <input
            placeholder="Nueva Cantidad"
            value={nuevaCantidad}
            onChange={e => setNuevaCantidad(e.target.value)}
          />
          <button onClick={handleActualizarCantidad}>Actualizar</button>
        </div>
      </div>

      {/* Eliminar Ítem */}
      <div>
        <h2>Eliminar Ítem de Orden</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 400 }}>
          <input
            placeholder="ID Detalle"
            value={idDetalleEliminar}
            onChange={e => setIdDetalleEliminar(e.target.value)}
          />
          <button onClick={handleEliminarDetalle}>Eliminar</button>
        </div>
      </div>

      {mensaje && <p>{mensaje}</p>}
    </div>
  )
}

export default Ordenes