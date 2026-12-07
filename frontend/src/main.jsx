import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AuthProvider } from './context/AuthContext'
import { PlayerProvider } from './context/PlayerContext'
import ProtectedRoute from './router/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import './styles/index.css'

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    if (this.state.error) return <main className="grid min-h-screen place-items-center bg-black px-5 text-white"><section className="w-full max-w-lg border border-red-900 bg-[#151515] p-6"><p className="text-xs font-bold uppercase tracking-widest text-red-400">Erro na aplicação</p><h1 className="mt-2 text-xl font-semibold">A tela não pôde ser carregada.</h1><p className="mt-3 text-sm text-zinc-400">Atualize a página. Se o problema continuar, reinicie o frontend.</p><pre className="mt-4 overflow-auto border border-zinc-800 bg-black p-3 text-xs text-red-300">{this.state.error.message}</pre></section></main>
    return this.props.children
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><AppErrorBoundary><BrowserRouter><AuthProvider><PlayerProvider><Routes><Route path="/login" element={<LoginPage />} /><Route element={<ProtectedRoute />}><Route path="/" element={<HomePage />} /></Route></Routes><Toaster theme="dark" position="top-right" /></PlayerProvider></AuthProvider></BrowserRouter></AppErrorBoundary></React.StrictMode>)
