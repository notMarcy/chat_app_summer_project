import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/axios'

export const registerUser = createAsyncThunk(
	'auth/register',
	async (formData, { rejectWithValue }) => {
		try {
			const { data } = await api.post('/auth/register', formData)
			return data
		} catch (err) {
			return rejectWithValue(
				err.response?.data?.errors?.[0]?.msg ||
					err.response?.data?.message ||
					'Ошибка регистрации',
			)
		}
	},
)

export const loginUser = createAsyncThunk(
	'auth/login',
	async (credentials, { rejectWithValue }) => {
		try {
			const { data } = await api.post('/auth/login', credentials)
			return data
		} catch (err) {
			return rejectWithValue(
				err.response?.data?.errors?.[0]?.msg ||
					err.response?.data?.message ||
					'Ошибка входа',
			)
		}
	},
)

export const logoutUser = createAsyncThunk(
	'auth/logout',
	async (_, { rejectWithValue }) => {
		try {
			await api.post('/auth/logout')
		} catch (err) {
			return rejectWithValue('Ошибка выхода ', err.message)
		}
	},
)

export const fetchCurrentUser = createAsyncThunk(
	'auth/fetchCurrentUser',
	async (_, { rejectWithValue }) => {
		try {
			const { data } = await api.get('/auth/me')
			return data
		} catch (err) {
			return rejectWithValue(err.response?.data?.message || 'Не авторизован')
		}
	},
)

const authSlice = createSlice({
	name: 'auth',
	initialState: {
		user: null,
		accessToken: null,
		isLoading: false,
		isInitialized: false,
		error: null,
	},
	reducers: {
		setCredentials(state, action) {
			state.user = action.payload.user
			state.accessToken = action.payload.accessToken
		},
		logout(state) {
			state.user = null
			state.accessToken = null
		},
		clearError(state) {
			state.error = null
		},
	},
	extraReducers: builder => {
		builder
			.addCase(registerUser.pending, state => {
				state.isLoading = true
				state.error = null
			})
			.addCase(registerUser.fulfilled, (state, action) => {
				state.isLoading = false
				state.user = action.payload.user
				state.accessToken = action.payload.accessToken
			})
			.addCase(registerUser.rejected, (state, action) => {
				state.isLoading = false
				state.error = action.payload
			})

		builder
			.addCase(loginUser.pending, state => {
				state.isLoading = true
				state.error = null
			})
			.addCase(loginUser.fulfilled, (state, action) => {
				state.isLoading = false
				state.user = action.payload.user
				state.accessToken = action.payload.accessToken
			})
			.addCase(loginUser.rejected, (state, action) => {
				state.isLoading = false
				state.error = action.payload
			})

		builder.addCase(logoutUser.fulfilled, state => {
			state.user = null
			state.accessToken = null
		})

		builder
			.addCase(fetchCurrentUser.pending, state => {
				state.isLoading = true
			})
			.addCase(fetchCurrentUser.fulfilled, (state, action) => {
				state.isLoading = false
				state.isInitialized = true
				state.user = action.payload.user
			})
			.addCase(fetchCurrentUser.rejected, state => {
				state.isLoading = false
				state.isInitialized = true
				state.user = null
				state.accessToken = null
			})
	},
})

export const { setCredentials, logout, clearError } = authSlice.actions

export const selectUser = state => state.auth.user
export const selectAccessToken = state => state.auth.accessToken
export const selectIsAuthenticated = state => !!state.auth.user
export const selectAuthLoading = state => state.auth.isLoading
export const selectAuthError = state => state.auth.error
export const selectIsInitialized = state => state.auth.isInitialized

export default authSlice.reducer
