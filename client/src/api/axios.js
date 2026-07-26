import axios from 'axios'
import { store } from '../app/store'
import { setCredentials, logout } from '../features/auth/authSlice'

const api = axios.create({
	baseURL: 'http://localhost:3000',
	withCredentials: true,
})

api.interceptors.request.use(
	config => {
		const { accessToken } = store.getState().auth

		if (accessToken) {
			config.headers['Authorization'] = `Bearer ${accessToken}`
		}

		return config
	},

	error => Promise.reject(error),
)

// interceptor : обновление токена при 401

let isRefreshing = false
let failedQueue = [] // очередь запросов

const processQueue = (error, token = null) => {
	failedQueue.forEach(prom => {
		if (error) {
			prom.reject(error)
		} else {
			prom.resolve(token)
		}
	})

	failedQueue = []
}

api.interceptors.response.use(
	response => response,
	async error => {
		const originalRequest = error.config

		if (
			error.response?.status === 401 &&
			!originalRequest._retry &&
			!originalRequest.url.includes('/auth/refresh') &&
			!originalRequest.url.includes('/auth/login')
		) {
			if (isRefreshing) {
				return new Promise((resolve, reject) => {
					failedQueue.push({ resolve, reject })
				})
					.then(accessToken => {
						originalRequest.headers['Authorization'] = `Bearer ${accessToken}`
						return api(originalRequest)
					})
					.catch(err => Promise.reject(err))
			}

			originalRequest._retry = true
			isRefreshing = true

			try {
				const { data } = await api.post('/auth/refresh')
				const { accessToken, user } = data

				store.dispatch(setCredentials({ user, accessToken }))

				processQueue(null, accessToken)

				originalRequest.headers['Authorization'] = `Bearer ${accessToken}`
				return api(originalRequest)
			} catch (refreshError) {
				processQueue(refreshError, null)
				store.dispatch(logout())
				return Promise.reject(refreshError)
			} finally {
				isRefreshing = false
			}
		}

		return Promise.reject(error)
	},
)

export default api
