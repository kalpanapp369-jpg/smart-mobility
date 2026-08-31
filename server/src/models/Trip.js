const mongoose = require('mongoose');
const { placeSchema, stopSchema } = require('./schemas/geo');

const TRIP_KINDS = ['commuter_trip', 'delivery_job'];
const TRIP_STATUSES = ['planned', 'in_progress', 'completed', 'cancelled', 'delayed'];
const RISK_LEVELS = ['low', 'medium', 'high'];

const tripSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    kind: { type: String, required: true, enum: TRIP_KINDS },
    origin: { type: placeSchema, required: true },
    destination: { type: placeSchema, required: true },
    stops: { type: [stopSchema], default: [] },
    scheduledTime: { type: Date, required: true, index: true },
    status: { type: String, required: true, enum: TRIP_STATUSES, default: 'planned' },
    assignedDriver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    distanceKm: { type: Number, min: 0, default: null },
    estimatedDurationMin: { type: Number, min: 0, default: null },
    actualDurationMin: { type: Number, min: 0, default: null },
    aiRouteSummary: { type: String, default: null, maxlength: 4000 },
    aiDisruptionRisk: {
      level: { type: String, enum: [...RISK_LEVELS, null], default: null },
      reason: { type: String, default: null, maxlength: 2000 },
      confidence: { type: Number, min: 0, max: 1, default: null },
    },
  },
  { timestamps: true }
);

tripSchema.index({ user: 1, status: 1 });
tripSchema.index({ assignedDriver: 1, status: 1 });
tripSchema.index({ kind: 1, status: 1, scheduledTime: 1 });

module.exports = mongoose.model('Trip', tripSchema);
