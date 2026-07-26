import { socketAuthMiddleware } from './authMiddleware.js'
import { roomHandlers } from './roomHandlers.js'
import { messageHandlers } from './messageHandlers.js'

export const initializeSocket = io => {
	// io.use(socketAuthMiddleware)

	io.on('connection', socket => {
		console.log('new user connected', socket.id)

		roomHandlers(socket, io)
		messageHandlers(socket, io)

		socket.on('disconnect', () => {
			console.log('user disconnected')
		})
	})
}
