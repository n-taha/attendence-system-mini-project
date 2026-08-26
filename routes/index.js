const router = require('express').Router()
const authRoutes = require('./authroutes')
const userRoutes = require('./user')
const authenticate = require('../middleware/authenticate');
const adminAttendenceRoutes = require('./admin-attendence')
const studentAttendenceRoutes = require('./student-attendence')

router.use('/api/v1/auth', authRoutes);
router.use('/api/v1/users', authenticate, userRoutes);
router.use('/api/v1/admin/attendence', authenticate, adminAttendenceRoutes);
router.use('/api/v1/student/attendence', authenticate, studentAttendenceRoutes);

module.exports = router