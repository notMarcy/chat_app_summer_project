import { generateTokens, setTokensCookie } from '../utils/generateTokens.js'
import jwt from 'jsonwebtoken'
import User from '../models/userModel.js'
import { loginUser, refresh, registerUser } from '../services/authServices.js'

export const register = async (req, res, next) => {
	try {
		const { user, tokens } = await registerUser(req.body)

		setTokensCookie(res, tokens)

		return res.status(201).json({
			message: 'Регистрация успешна',
			user,
			accessToken: tokens.accessToken,
		})
	} catch (error) {
		next(error)
	}
}

export const login = async (req, res, next) => {
	try {
		const { user, tokens } = await loginUser(req.body)

		setTokensCookie(res, tokens)

		return res.json({
			message: 'Вход выполнен',
			user,
			accessToken: tokens.accessToken,
		})
	} catch (error) {
		next(error)
	}
}

export const refreshToken = async (req, res) => {
	try {
		const tokens = refresh(req.cookies)

		setTokensCookie(res, tokens)

		res.json({
			_id: req.user._id,
			username: req.user.username,
			email: req.user.email,
			avatar: req.user.avatar,
		})
	} catch (error) {
		next(error)
	}
}

export const checkAuth = async (req, res, next) => {
	try {
		if (!req.user) {
			res.status(401)
			throw new Error('You are not authorized')
		}

		res.json({
			_id: req.user._id,
			username: req.user.username,
			email: req.user.email,
			avatar: req.user.avatar,
		})
	} catch (error) {
		next(error)
	}
}

export const logout = async (req, res, next) => {
	try {
		res.clearCookie('refreshToken')
		res.clearCookie('accessToken')
		res.status(200).json({ message: 'You have successfully logged out' })
	} catch (error) {
		next(error)
	}
}
