const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const { connectDb } = require('../config/db');
const User = require('../models/User');
const Trip = require('../models/Trip');
const FleetVehicle = require('../models/FleetVehicle');
const TripLog = require('../models/TripLog');
const logger = require('./logger');

const SEED_PASSWORD = 'SeedPass123!';
const SEED_DOMAIN = '@seed.routewise.test';

const PLACES = {
  hitechCity: { label: 'HITEC City, Hyderabad', lat: 17.4483, lng: 78.3908 },
  gachibowli: { label: 'Gachibowli, Hyderabad', lat: 17.4401, lng: 78.3489 },
  madhapur: { label: 'Madhapur, Hyderabad', lat: 17.4486, lng: 78.3915 },
  jubileeHills: { label: 'Jubilee Hills, Hyderabad', lat: 17.4326, lng: 78.4071 },
  banjaraHills: { label: 'Banjara Hills, Hyderabad', lat: 17.4156, lng: 78.4347 },
  ameerpet: { label: 'Ameerpet, Hyderabad', lat: 17.4375, lng: 78.4483 },
  secunderabad: { label: 'Secunderabad Junction', lat: 17.4399, lng: 78.4983 },
  charminar: { label: 'Charminar, Hyderabad', lat: 17.3616, lng: 78.4747 },
  airport: { label: 'Rajiv Gandhi International Airport', lat: 17.2403, lng: 78.4294 },
  kukatpally: { label: 'Kukatpally, Hyderabad', lat: 17.4948, lng: 78.3996 },
  begumpet: { label: 'Begumpet, Hyderabad', lat: 17.4447, lng: 78.4622 },
  lbNagar: { label: 'LB Nagar, Hyderabad', lat: 17.3457, lng: 78.5522 },
};

const WEATHER = ['Clear', 'Overcast', 'Light rain', 'Heavy rain', 'Heatwave', 'Fog', 'Thunderstorm'];
const CONGESTION = ['low', 'medium', 'high'];

function hoursAgo(hours) {
  return new Date(Date.now() - hours * 60 * 60 * 1000);
}

function hoursFromNow(hours) {
  return new Date(Date.now() + hours * 60 * 60 * 1000);
}

async function upsertUser(data) {
  const password = await bcrypt.hash(SEED_PASSWORD, 10);
  return User.findOneAndUpdate(
    { email: data.email },
    { ...data, password },
    { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
  );
}

async function seed() {
  await connectDb();

  const commuter = await upsertUser({
    name: 'Sneha Reddy',
    email: `sneha${SEED_DOMAIN}`,
    role: 'commuter',
    phone: '9876500001',
  });

  const admin = await upsertUser({
    name: 'Ops Admin',
    email: `admin${SEED_DOMAIN}`,
    role: 'admin',
    phone: '9876500000',
  });

  const driversMeta = [
    {
      name: 'Ravi Kumar',
      email: `ravi${SEED_DOMAIN}`,
      phone: '9876500101',
      vehicleType: 'car',
      vehicleNumber: 'TS09AB1101',
      capacity: 4,
      currentLocation: { lat: PLACES.hitechCity.lat, lng: PLACES.hitechCity.lng },
      isAvailable: true,
      fleet: { type: 'car', vehicleNumber: 'TS09AB1101', capacity: 4, status: 'idle' },
    },
    {
      name: 'Ananya Sharma',
      email: `ananya${SEED_DOMAIN}`,
      phone: '9876500102',
      vehicleType: 'van',
      vehicleNumber: 'TS09CD2202',
      capacity: 8,
      currentLocation: { lat: PLACES.banjaraHills.lat, lng: PLACES.banjaraHills.lng },
      isAvailable: true,
      fleet: { type: 'van', vehicleNumber: 'TS09CD2202', capacity: 8, status: 'idle' },
    },
    {
      name: 'Imran Ali',
      email: `imran${SEED_DOMAIN}`,
      phone: '9876500103',
      vehicleType: 'bike',
      vehicleNumber: 'TS09EF3303',
      capacity: 1,
      currentLocation: { lat: PLACES.secunderabad.lat, lng: PLACES.secunderabad.lng },
      isAvailable: false,
      fleet: { type: 'bike', vehicleNumber: 'TS09EF3303', capacity: 1, status: 'idle' },
    },
  ];

  const drivers = [];
  for (const meta of driversMeta) {
    const { fleet, ...userFields } = meta;
    const driver = await upsertUser({ ...userFields, role: 'driver' });
    drivers.push(driver);

    await FleetVehicle.findOneAndUpdate(
      { vehicleNumber: fleet.vehicleNumber },
      {
        driver: driver._id,
        type: fleet.type,
        capacity: fleet.capacity,
        status: fleet.status,
        lastLocation: {
          lat: userFields.currentLocation.lat,
          lng: userFields.currentLocation.lng,
          updatedAt: new Date(),
        },
      },
      { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
    );
  }

  const seedUserIds = [commuter._id, admin._id, ...drivers.map((driver) => driver._id)];
  const existingTrips = await Trip.find({ user: { $in: seedUserIds } }).select('_id');
  const tripIds = existingTrips.map((trip) => trip._id);
  await TripLog.deleteMany({ trip: { $in: tripIds } });
  await Trip.deleteMany({ _id: { $in: tripIds } });

  const completedRoutes = [
    [PLACES.gachibowli, PLACES.hitechCity],
    [PLACES.madhapur, PLACES.airport],
    [PLACES.jubileeHills, PLACES.charminar],
    [PLACES.kukatpally, PLACES.ameerpet],
    [PLACES.secunderabad, PLACES.hitechCity],
    [PLACES.begumpet, PLACES.lbNagar],
    [PLACES.banjaraHills, PLACES.gachibowli],
    [PLACES.airport, PLACES.jubileeHills],
    [PLACES.charminar, PLACES.secunderabad],
    [PLACES.ameerpet, PLACES.madhapur],
    [PLACES.lbNagar, PLACES.airport],
    [PLACES.hitechCity, PLACES.kukatpally],
    [PLACES.gachibowli, PLACES.banjaraHills],
    [PLACES.madhapur, PLACES.begumpet],
    [PLACES.secunderabad, PLACES.charminar],
  ];

  const completedTrips = [];
  for (let i = 0; i < completedRoutes.length; i += 1) {
    const [origin, destination] = completedRoutes[i];
    const driver = drivers[i % drivers.length];
    const delayMinutes = [0, 4, 8, 12, 18, 25, 32, 40, 6, 15, 22, 3, 11, 28, 9][i];
    const congestionLevel = CONGESTION[i % CONGESTION.length];
    const weatherCondition = WEATHER[i % WEATHER.length];
    const estimated = 25 + (i % 5) * 8;
    const kind = i % 5 === 0 ? 'delivery_job' : 'commuter_trip';
    const stops =
      kind === 'delivery_job'
        ? [{ ...PLACES.ameerpet, order: 1 }, { ...PLACES.begumpet, order: 2 }]
        : [];

    const trip = await Trip.create({
      user: commuter._id,
      kind,
      origin,
      destination,
      stops,
      scheduledTime: hoursAgo(24 * (i + 1) + 3),
      status: 'completed',
      assignedDriver: driver._id,
      distanceKm: 8 + i * 1.4,
      estimatedDurationMin: estimated,
      actualDurationMin: estimated + delayMinutes,
      aiRouteSummary: null,
    });

    await TripLog.create({
      trip: trip._id,
      delayMinutes,
      congestionLevel,
      weatherCondition,
      notes: `${weatherCondition} conditions with ${congestionLevel} congestion on ${origin.label} to ${destination.label}.`,
      loggedAt: hoursAgo(24 * (i + 1)),
    });

    completedTrips.push(trip);
  }

  const plannedRoutes = [
    [PLACES.hitechCity, PLACES.airport],
    [PLACES.gachibowli, PLACES.secunderabad],
    [PLACES.kukatpally, PLACES.charminar],
    [PLACES.banjaraHills, PLACES.madhapur],
    [PLACES.ameerpet, PLACES.lbNagar],
  ];

  const plannedTrips = [];
  for (let i = 0; i < plannedRoutes.length; i += 1) {
    const [origin, destination] = plannedRoutes[i];
    plannedTrips.push(
      await Trip.create({
        user: commuter._id,
        kind: i === 0 ? 'delivery_job' : 'commuter_trip',
        origin,
        destination,
        stops: i === 0 ? [{ ...PLACES.begumpet, order: 1 }] : [],
        scheduledTime: hoursFromNow(6 + i * 8),
        status: 'planned',
        assignedDriver: i < 3 ? drivers[i]._id : null,
        distanceKm: 12 + i * 3,
        estimatedDurationMin: 30 + i * 10,
      })
    );
  }

  logger.info(
    `Seed complete: ${drivers.length} drivers, ${completedTrips.length} completed trips, ${plannedTrips.length} planned trips. Admin ${admin.email}`
  );
  logger.info(`Seed login password for all seed users: ${SEED_PASSWORD}`);

  await mongoose.disconnect();
}

seed().catch(async (error) => {
  logger.error('Seed failed', error.message);
  await mongoose.disconnect();
  process.exit(1);
});
