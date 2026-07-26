import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const validate = values => {
	const errors = {}

	if (!values.username.trim()) {
		errors.username = 'Имя пользователя обязательно'
	} else if (values.username.length < 3) {
		errors.username = 'Минимум 3 символа'
	} else if (!/^[a-zA-Z0-9_]+$/.test(values.username)) {
		errors.username = 'Только буквы, цифры и _'
	}

	if (!values.email.trim()) {
		errors.email = 'Email обязателен'
	} else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
		errors.email = 'Некорректный email'
	}

	if (!values.password) {
		errors.password = 'Пароль обязателен'
	} else if (values.password.length < 6) {
		errors.password = 'Минимум 6 символов'
	} else if (!/\d/.test(values.password)) {
		errors.password = 'Пароль должен содержать хотя бы одну цифру'
	}

	if (values.password !== values.confirmPassword) {
		errors.confirmPassword = 'Пароли не совпадают'
	}

	return errors
}

const Register = () => {
	const { register, isLoading, error, clearAuthError } = useAuth()

	const [values, setValues] = useState({
		username: '',
		email: '',
		password: '',
		confirmPassword: '',
	})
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
		if (isLoading) return

		e.preventDefault()
		setTouched({
			username: true,
			email: true,
			password: true,
			confirmPassword: true,
		})

		const errors = validate(values)
		setFieldErrors(errors)

		if (Object.keys(errors).length > 0) return

		const { confirmPassword, ...dataToSend } = values
		await register(dataToSend)
	}

	return (
		<div className='auth-container'>
			<div className='auth-card'>
				<h1 className='auth-title'>Регистрация</h1>

				{error && <div className='alert alert-error'>{error}</div>}

				<form onSubmit={handleSubmit} noValidate>
					<div className='form-group'>
						<label htmlFor='username'>Имя пользователя</label>
						<input
							id='username'
							name='username'
							type='text'
							value={values.username}
							onChange={handleChange}
							onBlur={handleBlur}
							className={fieldErrors.username ? 'input-error' : ''}
							placeholder='john_doe'
							autoComplete='username'
						/>
						{fieldErrors.username && (
							<span className='error-message'>{fieldErrors.username}</span>
						)}
					</div>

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
							placeholder='Минимум 6 символов и цифра'
							autoComplete='new-password'
						/>
						{fieldErrors.password && (
							<span className='error-message'>{fieldErrors.password}</span>
						)}
					</div>

					<div className='form-group'>
						<label htmlFor='confirmPassword'>Подтвердить пароль</label>
						<input
							id='confirmPassword'
							name='confirmPassword'
							type='password'
							value={values.confirmPassword}
							onChange={handleChange}
							onBlur={handleBlur}
							className={fieldErrors.confirmPassword ? 'input-error' : ''}
							placeholder='Повторите пароль'
							autoComplete='new-password'
						/>
						{fieldErrors.confirmPassword && (
							<span className='error-message'>
								{fieldErrors.confirmPassword}
							</span>
						)}
					</div>

					<button
						type='submit'
						className='btn btn-primary'
						disabled={isLoading}
					>
						{isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
					</button>
				</form>

				<p className='auth-link'>
					Уже есть аккаунт? <Link to='/login'>Войти</Link>
				</p>
			</div>
		</div>
	)
}

export default Register
