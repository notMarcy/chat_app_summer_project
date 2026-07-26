import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
	selectIsAuthenticated,
	selectIsInitialized,
} from '../features/auth/authSlice'

const ProtectedRoute = ({ children }) => {
	const isAuthenticated = useSelector(selectIsAuthenticated)
	const isInitialized = useSelector(selectIsInitialized)
	const location = useLocation()

	if (!isInitialized) {
		return (
			<div className='loading-screen'>
				<div className='spinner' />
				<p>Загрузка...</p>
			</div>
		)
	}

	if (!isAuthenticated) {
		return <Navigate to='/login' state={{ from: location }} replace />
	}

	return children
}

export default ProtectedRoute
