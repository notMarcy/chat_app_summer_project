import Chat from '../models/chatModel.js'
import Message from '../models/messageModel.js'

export const emojiHandlers = (socket, io) => {
	socket.on('sendEmoji', async ({ chatId, authorId, text }) => {
		try {
			// message validation
			// message save to DB

			const fullMessage = { authorId, text }

			io.to(chatId).emit('newEmoji', fullMessage)
		} catch (error) {
			socket.emit('emoji_send_error', {
				type: 'INTERNAL_ERROR',
				message: 'failed to send emoji',
				code: 'INTERNAL_ERROR',
				detail: error.message,
			})
		}
	})
}
