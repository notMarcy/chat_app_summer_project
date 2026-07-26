import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'

const avatarSchema = mongoose.Schema(
	{
		publicId: String,
		url: String,
		uploadedAt: Date,
	},
	{
		_id: false,
	},
)

const userSchema = mongoose.Schema(
	{
		username: {
			type: String,
			required: [true, 'Username is required'],
			unique: true,
			trim: true,
			minLength: [3, 'Username must be at least 3 characters'],
			maxLength: [20, 'Username must be less than 20 characters'],
			index: true,
		},
		email: {
			type: String,
			required: [true, 'Email is required'],
			unique: true,
			trim: true,
			match: [
				/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
				'Invalid email format',
			],
			maxLength: [100, 'Email must be less than 100 characters'],
		},
		password: {
			type: String,
			required: [true, 'Password is required'],
			minLength: [6, 'Password must be at least 3 characters'],
			select: false,
		},
		chats: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: 'Chat',
			},
		],
		avatar: { type: avatarSchema, default: null },
	},
	{
		timestamps: true,
		toJSON: {
			virtuals: true,
			transform: (doc, ret) => {
				delete ret.password
				return ret
			},
		},
		toObject: {
			virtuals: true,
		},
	},
)

userSchema.pre('save', async function () {
	if (!this.isModified('password')) return
	const salt = await bcrypt.genSalt(10)
	this.password = await bcrypt.hash(this.password, salt)
})

userSchema.methods.correctPassword = async (
	candidatePassword,
	userPassword,
) => {
	return await bcrypt.compare(candidatePassword, userPassword)
}

userSchema.methods.toSafeObject = function () {
	return {
		_id: this._id,
		username: this.username,
		email: this.email,
		avatar: this.avatar,
	}
}

userSchema.methods.comparePassword = async function (candidatePassword) {
	return bcrypt.compare(candidatePassword, this.password)
}

const User = new mongoose.model('User', userSchema)
export default User
