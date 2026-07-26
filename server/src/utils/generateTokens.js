import jwt from 'jsonwebtoken'

export const generateTokens = id => {
	const accessToken = jwt.sign({ id: id }, process.env.ACCESS_TOKEN_SECRET, {
		expiresIn: process.env.ACCESS_TOKEN_EXPIRES, // 15m
	})

	const refreshToken = jwt.sign({ id: id }, process.env.REFRESH_TOKEN_SECRET, {
		expiresIn: process.env.REFRESH_TOKEN_EXPIRES, // 7d
	})

	return { accessToken, refreshToken }
}

export const setTokensCookie = (res, tokens) => {
	res.cookie('refreshToken', tokens.refreshToken, {
		maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
		httpOnly: true,
	})

	res.cookie('accessToken', tokens.accessToken, {
		maxAge: 15 * 60 * 1000, // 15 minutes
		httpOnly: true,
	})
}
