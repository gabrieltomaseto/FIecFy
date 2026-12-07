import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api', headers: { Accept: 'application/json' } })
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('fiecfy_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
api.interceptors.response.use((response) => response, (error) => {
  if (error.response?.status === 401) localStorage.removeItem('fiecfy_token')
  return Promise.reject(error)
})
const validationLabels = {
  name: 'Nome',
  email: 'E-mail',
  password: 'Senha',
  password_confirmation: 'Confirmação da senha',
}

function translateValidationMessage(message) {
  const text = String(message || '')
  const normalized = text.toLowerCase()
  if (normalized.includes('confirmation') && normalized.includes('match')) return 'A confirmação da senha não confere.'
  if (normalized.includes('already been taken')) return 'Este e-mail já está cadastrado.'
  if (normalized.includes('at least') && normalized.includes('characters')) return 'A senha deve ter pelo menos 8 caracteres.'
  if (normalized.includes('valid') && normalized.includes('email')) return 'Informe um e-mail válido.'
  if (normalized.includes('required')) return 'Campo obrigatório.'
  return text
}

export const getMessage = (error, fallback = 'Não foi possível concluir a ação.') => {
  const payload = error.response?.data
  const firstError = Object.entries(payload?.errors || {})[0]
  if (firstError) {
    const [field, messages] = firstError
    const message = Array.isArray(messages) ? messages[0] : messages
    const label = validationLabels[field] || field
    return `${label}: ${translateValidationMessage(message)}`
  }
  return payload?.message || fallback
}
export default api
