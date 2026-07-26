import { useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
	registerUser,
	loginUser,
	logoutUser,
	clearError,
	selectUser,
	selectIsAuthenticated,
	selectAuthLoading,
	selectAuthError,
} from '../features/auth/authSlice'

/**
 * Хук инкапсулирует всю логику аутентификации
 */
const useAuth = () => {
	const dispatch = useDispatch()
	const navigate = useNavigate()

	const user = useSelector(selectUser)
	const isAuthenticated = useSelector(selectIsAuthenticated)
	const isLoading = useSelector(selectAuthLoading)
	const error = useSelector(selectAuthError)

	const register = async formData => {
		const result = await dispatch(registerUser(formData))
		if (registerUser.fulfilled.match(result)) {
			navigate('/main')
		}
	}

	const login = async (credentials, from = '/main') => {
		const result = await dispatch(loginUser(credentials))
		if (loginUser.fulfilled.match(result)) {
			navigate(from, { replace: true })
		}
	}

	const logoutHandler = async () => {
		await dispatch(logoutUser())
		navigate('/login')
	}

	const clearAuthError = useCallback(() => dispatch(clearError()), [dispatch])

	return {
		user,
		isAuthenticated,
		isLoading,
		error,
		register,
		login,
		logout: logoutHandler,
		clearAuthError,
	}
}

export default useAuth
