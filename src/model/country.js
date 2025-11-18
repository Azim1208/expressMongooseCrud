import mongoose from 'mongoose';

const countrySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  population: { type: String, required: true },
  capital: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Country', countrySchema);