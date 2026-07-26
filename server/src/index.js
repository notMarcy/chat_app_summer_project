import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import { errorHandler } from './middlewares/errorMiddleware.js'
import http from 'http'
import authRouter from './routes/authRotes.js'
import cookieParser from 'cookie-parser'
import mongoose from 'mongoose'
import { Server as IOServer } from 'socket.io'
import { initializeSocket } from './socket/index.js'

dotenv.config()

const app = express()

app.use(
	cors({
		origin: [process.env.CLIENT_URL],
		credentials: true,
		methods: ['GET', 'POST', 'PUT', 'DELETE'],
		allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
	}),
)

app.use(express.json())
app.use(cookieParser())

// routes:

app.use('/auth', authRouter)
// app.use('/users', userRouter)
// app.use('/chats', chatRouter)

app.use(errorHandler)

// socket

const PORT = process.env.PORT || 3000
const server = http.createServer(app)

const io = new IOServer(server, {
	cors: {
		origin: [process.env.CLIENT_URL],
		credentials: true,
	},
})

initializeSocket(io)

mongoose
	.connect(process.env.MONGO_URI)
	.then(() => {
		console.log('MongoDB connected')
		server.listen(PORT, () => {
			console.log(`Server is running on PORT: ${PORT}`)
		})
	})
	.catch(err => {
		console.error('MongoDB connection ERROR! ', err)
		process.exit(1)
	})
