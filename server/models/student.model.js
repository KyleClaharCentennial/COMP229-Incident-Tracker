import mongoose from 'mongoose'

const StudentSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  email:   { type: String, required: true },
  program: { type: String, required: true },
  year:    { type: Number, required: true }
})

export default mongoose.model('Student', StudentSchema)