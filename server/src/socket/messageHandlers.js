import Chat from '../models/chatModel.js'
import Message from '../models/messageModel.js'

export const messageHandlers = (socket, io) => {
	socket.on('sendMessage', async ({ chatId, authorId, text }) => {
		try {
			// message validation
			// message save to DB

			const fullMessage = { authorId, text }

			io.to(chatId).emit('newMessage', fullMessage)
		} catch (error) {
			socket.emit('message_send_error', {
				type: 'INTERNAL_ERROR',
				message: 'failed to send message',
				code: 'INTERNAL_ERROR',
				detail: error.message
			})
		}
	})
}
