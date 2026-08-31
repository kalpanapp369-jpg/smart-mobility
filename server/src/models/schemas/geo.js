const { Schema } = require('mongoose');

const geoPointSchema = new Schema(
  {
    lat: { type: Number, required: true, min: -90, max: 90 },
    lng: { type: Number, required: true, min: -180, max: 180 },
  },
  { _id: false }
);

const placeSchema = new Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 255 },
    lat: { type: Number, required: true, min: -90, max: 90 },
    lng: { type: Number, required: true, min: -180, max: 180 },
  },
  { _id: false }
);

const stopSchema = new Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 255 },
    lat: { type: Number, required: true, min: -90, max: 90 },
    lng: { type: Number, required: true, min: -180, max: 180 },
    order: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

module.exports = { geoPointSchema, placeSchema, stopSchema };
