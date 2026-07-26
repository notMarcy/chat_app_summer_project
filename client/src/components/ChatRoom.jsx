import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { socket } from '../socket/socket'

import {
	roomJoined,
	roomLeft,
	socketError,
	clearError
} from '../features/chat/chatSlice'

export const ChatRoom = () => {
	const dispatch = useDispatch()

	const { connected, roomId, messages, events, error } = useSelector(
		state => state.chat
	)

	const [chatId, setChatId] = useState('room-1')
	const [userId, setUserId] = useState('user-1')
	const [username, setUsername] = useState('User-1')
	const [text, setText] = useState('')

	const joinRoom = event => {
		event.preventDefault()

		socket.emit('joinRoom', {
			chatId,
			userId,
			username
		})

		dispatch(roomJoined(chatId))
	}

	const leaveRoom = () => {
		socket.emit('leaveRoom', {
			chatId: roomId,
			userId,
			username
		})

		dispatch(roomLeft())
	}

	const sendMessage = event => {
		event.preventDefault()

		socket.emit('sendMessage', {
			chatId: roomId,
			authorId: userId,
			text
		})

		setText('')
	}

	return (
		<section>
			<h2>Комната: {roomId || 'Не выбрана'}</h2>

			<form onSubmit={joinRoom}>
				<input
					type='text'
					value={chatId}
					onChange={e => setChatId(e.target.value)}
					placeholder='chat id'
				/>

				<input
					type='text'
					value={userId}
					onChange={e => setUserId(e.target.value)}
					placeholder='user id'
				/>

				<input
					type='text'
					value={username}
					onChange={e => setUsername(e.target.value)}
					placeholder='username'
				/>

				<button type='submit' disabled={!connected}>
					Войти
				</button>
				<button disabled={!roomId} onClick={leaveRoom}>
					Выйти
				</button>
			</form>

			<h3>События</h3>
			<ul>
				{events.map((event, index) => (
					<li key={index}>{event.text}</li>
				))}
			</ul>

			<h3>Сообщения</h3>
			<ul>
				{messages.map((message, index) => (
					<li key={index}>
						<strong>{message.authorId}:</strong> {message.text}
					</li>
				))}
			</ul>

			<form onSubmit={sendMessage}>
				<input
					type='text'
					value={text}
					onChange={e => setText(e.target.value)}
					placeholder='сообщения'
				/>
				<button>Отправить</button>
			</form>
		</section>
	)
}
