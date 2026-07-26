import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const validate = values => {
	const errors = {}
	if (!values.email.trim()) errors.email = 'Email обязателен'
	else if (!/^\S+@\S+\.\S+$/.test(values.email))
		errors.email = 'Некорректный email'
	if (!values.password) errors.password = 'Пароль обязателен'
	return errors
}

const Login = () => {
	const { login, isLoading, error, clearAuthError } = useAuth()
	const location = useLocation()

	const from = location.state?.from?.pathname || '/main'

	const [values, setValues] = useState({ email: '', password: '' })
	const [fieldErrors, setFieldErrors] = useState({})
	const [touched, setTouched] = useState({})

	useEffect(() => {
		if (error) clearAuthError()
	}, [values, clearAuthError])

	const handleChange = e => {
		const { name, value } = e.target
		setValues(prev => ({ ...prev, [name]: value }))
		if (touched[name]) {
			const errors = validate({ ...values, [name]: value })
			setFieldErrors(prev => ({ ...prev, [name]: errors[name] }))
		}
	}

	const handleBlur = e => {
		const { name } = e.target
		setTouched(prev => ({ ...prev, [name]: true }))
		const errors = validate(values)
		setFieldErrors(prev => ({ ...prev, [name]: errors[name] }))
	}

	const handleSubmit = async e => {
		e.preventDefault()
		setTouched({ email: true, password: true })
		const errors = validate(values)
		setFieldErrors(errors)
		if (Object.keys(errors).length > 0) return
		await login(values, from)
	}

	return (
		<div className='auth-container'>
			<div className='auth-card'>
				<h1 className='auth-title'>Вход</h1>

				{location.state?.from && (
					<div className='alert alert-info'>
						Войдите для доступа к этой странице
					</div>
				)}

				{error && <div className='alert alert-error'>{error}</div>}

				<form onSubmit={handleSubmit} noValidate>
					<div className='form-group'>
						<label htmlFor='email'>Email</label>
						<input
							id='email'
							name='email'
							type='email'
							value={values.email}
							onChange={handleChange}
							onBlur={handleBlur}
							className={fieldErrors.email ? 'input-error' : ''}
							placeholder='john@example.com'
							autoComplete='email'
						/>
						{fieldErrors.email && (
							<span className='error-message'>{fieldErrors.email}</span>
						)}
					</div>

					<div className='form-group'>
						<label htmlFor='password'>Пароль</label>
						<input
							id='password'
							name='password'
							type='password'
							value={values.password}
							onChange={handleChange}
							onBlur={handleBlur}
							className={fieldErrors.password ? 'input-error' : ''}
							placeholder='Ваш пароль'
							autoComplete='current-password'
						/>
						{fieldErrors.password && (
							<span className='error-message'>{fieldErrors.password}</span>
						)}
					</div>

					<button
						type='submit'
						className='btn btn-primary'
						disabled={isLoading}
					>
						{isLoading ? 'Вход...' : 'Войти'}
					</button>
				</form>

				<p className='auth-link'>
					Нет аккаунта? <Link to='/register'>Зарегистрироваться</Link>
				</p>
			</div>
		</div>
	)
}

export default Login
