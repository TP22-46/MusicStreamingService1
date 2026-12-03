import { Navigate, Outlet } from 'react-router-dom'
import { useAppSelector } from '@/shared/lib'

export function ProtectedRoute() {
    const token = useAppSelector((state) => state.auth.token)
    if (!token) {
        return <Navigate to='/login' replace />
    }

    return <Outlet/>
}