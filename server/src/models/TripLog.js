const mongoose = require('mongoose');

const CONGESTION_LEVELS = ['low', 'medium', 'high'];

const tripLogSchema = new mongoose.Schema(
  {
    trip: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true },
    delayMinutes: { type: Number, required: true, min: 0, default: 0 },
    congestionLevel: { type: String, required: true, enum: CONGESTION_LEVELS },
    weatherCondition: { type: String, required: true, trim: true, maxlength: 80 },
    notes: { type: String, default: null, trim: true, maxlength: 2000 },
    loggedAt: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true }
);

tripLogSchema.index({ trip: 1, loggedAt: -1 });
tripLogSchema.index({ congestionLevel: 1, loggedAt: -1 });

module.exports = mongoose.model('TripLog', tripLogSchema);
