import jwt from 'jsonwebtoken'

export const authenticate = (req, res, next) => {
	const authHeader = req.headers['authorization']
	try {
		if (!authHeader || !authHeader.startsWith('Bearer ')) {
			res.status(401)
			throw new Error('AccessToken отсутствует')
		}

		const token = authHeader.split(' ')[1]

		const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
		req.userId = decoded.id
		next()
	} catch (err) {
		next(err)
	}
}
