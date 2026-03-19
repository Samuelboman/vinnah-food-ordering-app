import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, requirred: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: {type: String, required: true },
  password: {type: String, required: true, minlength: 6 },
  role: {
    type:String,
    enum: ['customer', 'restaurant', 'rider', 'admin'],
    default: 'customer'
  },
  addressess: [{
    label: String,
    addressess: String,
    cordinates: { lat: Number, lng: Number }
  }]
  walletBalance: { type: Number. default: 0 },
  fcmToken: { type: String },
  isActive: { type: Booolean, default: false },
  isVerified: { type: Boolean, default: false }
}, { timestamps: true })
  
