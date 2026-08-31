const mongoose = require('mongoose');
const { geoPointSchema } = require('./schemas/geo');

const ROLES = ['commuter', 'driver', 'admin'];
const VEHICLE_TYPES = ['car', 'van', 'bike', 'truck', 'bus', 'other'];

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    password: { type: String, required: true, select: false },
    role: { type: String, required: true, enum: ROLES, index: true },
    phone: { type: String, required: false, default: '+91 98480 00000', trim: true, maxlength: 30 },
    avatarUrl: { type: String, trim: true, default: null },
    authProvider: { type: String, enum: ['local', 'google'], default: 'local' },
    googleId: { type: String, sparse: true, default: null },
    vehicleType: { type: String, enum: [...VEHICLE_TYPES, null], default: null },
    vehicleNumber: { type: String, trim: true, uppercase: true, default: null },
    capacity: { type: Number, min: 1, default: null },
    currentLocation: { type: geoPointSchema, default: null },
    isAvailable: { type: Boolean, default: false },
  },
  { timestamps: true }
);

userSchema.index({ role: 1, isAvailable: 1 });
userSchema.index({ vehicleNumber: 1 }, { sparse: true });
userSchema.index({ googleId: 1 }, { sparse: true });

module.exports = mongoose.model('User', userSchema);
