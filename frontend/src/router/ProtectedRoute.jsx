import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export default function ProtectedRoute() { const { user, loading } = useAuth(); const location = useLocation(); if (loading) return <div className="min-h-screen bg-ink grid place-items-center text-lime">Carregando sua sessão…</div>; return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} /> }
