import mongoose from 'mongoose'

const IncidentSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  description: { type: String, required: true },
  priority:    { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  status:      { type: String, enum: ['Open', 'In Progress', 'Closed'], default: 'Open' },
  created:     { type: Date, default: Date.now }
})

export default mongoose.model('Incident', IncidentSchema)