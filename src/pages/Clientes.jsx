import { useState } from 'react'
import api from '../api/axios'

function Clientes() {
  const [form, setForm] = useState({ nombre: '', email: '', password: '' })
  const [mensaje, setMensaje] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      await api.post('/registrar-cliente', form)
      setMensaje('Cliente registrado correctamente.')
      setForm({ nombre: '', email: '', password: '' })
    } catch (err) {
      setMensaje('Error al registrar el cliente.')
    }
  }

  return (
    <div>
      <h2>Registrar Cliente</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 400 }}>
        <input
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        <button onClick={handleSubmit}>Registrar</button>
        {mensaje && <p>{mensaje}</p>}
      </div>
    </div>
  )
}

export default Clientes