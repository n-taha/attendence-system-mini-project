const router = require('express').Router()
const authRoutes = require('./authroutes')
const userRoutes = require('./user')
const authenticate = require('../middleware/authenticate');
const adminAttendence = require('./admin-attendence')

router.use('/api/v1/auth', authRoutes);
router.use('/api/v1/users', authenticate, userRoutes);
router.use('/api/v1/admin/attendence', authenticate, adminAttendence)

module.exports = router