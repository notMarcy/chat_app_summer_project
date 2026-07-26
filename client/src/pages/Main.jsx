// import useAuth from '../hooks/useAuth'
// import { useDispatch, useSelector } from 'react-redux'

import { useSocket } from '../hooks/useSocket'
import { ConnectionStatus } from '../components/ConnectionStatus'
import { ChatRoom } from '../components/ChatRoom'

const Main = () => {
	useSocket()
	// const dispatch = useDispatch()
	// const { user, logout, isLoading: authLoading } = useAuth()

	return (
		<main>
			<h1>Socket IO Chat</h1>

			<ConnectionStatus />
			<hr />
			<ChatRoom />
		</main>
	)
}

export default Main
