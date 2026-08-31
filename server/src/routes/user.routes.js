const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { listDriversSchema, listUsersSchema, updateMeSchema } = require('../utils/validators/userValidator');
const { listDrivers, listUsers, updateMe } = require('../controllers/user.controller');

const router = express.Router();

router.use(protect);

router.get('/', authorize('admin'), validate(listUsersSchema), listUsers);
router.get('/drivers', authorize('admin'), validate(listDriversSchema), listDrivers);
router.patch('/me', authorize('commuter', 'driver', 'admin'), validate(updateMeSchema), updateMe);

module.exports = router;
