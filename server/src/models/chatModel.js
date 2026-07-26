import mongoose from 'mongoose'

const chatSchema = mongoose.Schema(
	{
		title: {
			type: String,
			required: false,
			trim: true,
			minLength: 3,
			maxLength: 20
		},
		members: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: 'User',
				required: true
			}
		],
		messages: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: 'Message'
			}
		]
	},
	{
		timestamps: true,
		toJSON: { virtuals: true },
		toObject: { virtuals: true }
	}
)

const Chat = new mongoose.model('Chat', chatSchema)
export default Chat
