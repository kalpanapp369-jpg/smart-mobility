const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { toPublicUser } = require('../utils/auth');
const { getPagination, paginationMeta } = require('../utils/pagination');

const listDrivers = asyncHandler(async (req, res) => {
  const filter = { role: 'driver' };
  if (typeof req.validated.query?.isAvailable === 'boolean') {
    filter.isAvailable = req.validated.query.isAvailable;
  }

  const drivers = await User.find(filter).sort({ name: 1 });

  res.status(200).json({
    success: true,
    data: { drivers: drivers.map(toPublicUser) },
    message: 'Drivers retrieved',
  });
});

const listUsers = asyncHandler(async (req, res) => {
  const pagination = getPagination(req.validated.query || {});
  const filter = {};
  if (req.validated.query?.role) {
    filter.role = req.validated.query.role;
  }

  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(pagination.skip).limit(pagination.limit),
    User.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: {
      users: users.map(toPublicUser),
      pagination: paginationMeta({ ...pagination, total }),
    },
    message: 'Users retrieved',
  });
});

const updateMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) {
    throw new ApiError(401, 'Account no longer exists');
  }

  const updates = req.validated.body;
  const allowed = ['name', 'phone', 'avatarUrl'];
  if (user.role === 'driver') {
    allowed.push('vehicleType', 'vehicleNumber', 'capacity');
  }

  for (const key of allowed) {
    if (updates[key] !== undefined) {
      user[key] = updates[key];
    }
  }

  await user.save();

  res.status(200).json({
    success: true,
    data: { user: toPublicUser(user) },
    message: 'Profile updated',
  });
});

module.exports = { listDrivers, listUsers, updateMe };
