const router = require('express').Router()
const {getAttendence, getAttendenceStatus} = require('../controllers/studentAttendence')
router.get('/:id', getAttendence);
router.get('/status', getAttendenceStatus)

module.exports = router