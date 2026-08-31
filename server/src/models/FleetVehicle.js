const mongoose = require('mongoose');

const VEHICLE_TYPES = ['car', 'van', 'bike', 'truck', 'bus', 'other'];
const VEHICLE_STATUSES = ['idle', 'on_trip', 'maintenance'];

const lastLocationSchema = new mongoose.Schema(
  {
    lat: { type: Number, required: true, min: -90, max: 90 },
    lng: { type: Number, required: true, min: -180, max: 180 },
    updatedAt: { type: Date, required: true, default: Date.now },
  },
  { _id: false }
);

const fleetVehicleSchema = new mongoose.Schema(
  {
    driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    vehicleNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    type: { type: String, required: true, enum: VEHICLE_TYPES },
    capacity: { type: Number, required: true, min: 1 },
    status: { type: String, required: true, enum: VEHICLE_STATUSES, default: 'idle' },
    lastLocation: { type: lastLocationSchema, default: null },
  },
  { timestamps: true }
);

fleetVehicleSchema.index({ status: 1 });
fleetVehicleSchema.index({ driver: 1, status: 1 });
fleetVehicleSchema.index({ type: 1, status: 1 });

module.exports = mongoose.model('FleetVehicle', fleetVehicleSchema);
