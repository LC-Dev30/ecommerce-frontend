import { useState } from 'react'
import api from '../api/axios'

function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      const response = await api.post('/auth/login', form)
      localStorage.setItem('token', response.data.token)
      onLogin()
    } catch {
      setError('Credenciales incorrectas.')
    }
  }

  return (
    <div style={{ fontFamily: 'Arial', maxWidth: 400, margin: '100px auto' }}>
      <h2>Iniciar Sesión</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
        <button onClick={handleSubmit}>Entrar</button>
        {error && <p>{error}</p>}
      </div>
    </div>
  )
}

export default Login