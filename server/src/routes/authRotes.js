import express from 'express'
import {
	checkAuth,
	login,
	logout,
	refreshToken,
	register,
} from '../controllers/authController.js'
import { authenticate } from '../middlewares/authMiddleware.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.post('/refreshtoken', refreshToken)
router.post('/logout', logout)
router.get('/me', authenticate, checkAuth)

export default router
