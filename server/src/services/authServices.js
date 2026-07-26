import { generateTokens, setTokensCookie } from '../utils/generateTokens.js'
import jwt from 'jsonwebtoken'
import User from '../models/userModel.js'

export const registerUser = async ({ username, email, password }) => {
	console.log('register')
	const existingUser = await User.findOne({ $or: [{ email }, { username }] })
	if (existingUser) {
		console.log('user already exists')
		res.status(400)
		throw new Error('User with this email and/or username already exists')
	}
	const user = new User({
		username,
		email,
		password,
	})

	await user.save()

	const tokens = generateTokens(user._id)
	return {
		user: user.toSafeObject(),
		tokens,
	}
}

export const loginUser = async ({ email, password }) => {
	const user = await User.findOne({ email }).select('+password +refreshToken')
	if (!user) {
		res.status(401)
		throw new Error('Неверный email или пароль')
	}

	const isPasswordMatch = await user.comparePassword(password)
	if (!isPasswordMatch) {
		res.status(401)
		throw new Error('Неверный email или пароль')
	}

	const tokens = generateTokens(user._id)
	user.refreshToken = tokens.refreshToken
	await user.save()
	return {
		user: user.toSafeObject(),
		tokens,
	}
}

export const refresh = async ({ refreshToken }) => {
	if (!refreshToken) {
		res.status(401)
		throw new Error('You are not authorized. Please log in again')
	}

	const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN_SECRET)

	const user = await User.findById(decoded.id)

	if (!user) {
		res.status(401)
		throw new Error('You are not authorized. Please log in again')
	}

	const tokens = generateTokens(user._id)

	return tokens
}
