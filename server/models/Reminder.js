import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: String, required: true }, // could also be Date type
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional
}, { timestamps: true });

export default mongoose.model('Reminder', reminderSchema);
