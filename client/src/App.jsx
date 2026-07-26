import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
	fetchCurrentUser,
	selectIsInitialized,
} from './features/auth/authSlice'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Main from './pages/Main'

const AppRoutes = () => {
	const dispatch = useDispatch()
	const isInitialized = useSelector(selectIsInitialized)

	useEffect(() => {
		dispatch(fetchCurrentUser())
	}, [dispatch])

	if (!isInitialized) {
		return (
			<div className='loading-screen'>
				<div className='spinner' />
			</div>
		)
	}

	return (
		<Routes>
			<Route path='/login' element={<Login />} />
			<Route path='/register' element={<Register />} />

			<Route
				path='/main'
				element={
					<ProtectedRoute>
						<Main />
					</ProtectedRoute>
				}
			/>

			<Route path='/' element={<Navigate to='/main' replace />} />

			<Route path='*' element={<Navigate to='/main' replace />} />
		</Routes>
	)
}

const App = () => (
	<BrowserRouter>
		<AppRoutes />
	</BrowserRouter>
)

export default App
