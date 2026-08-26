const router = require('express').Router()
const {getEnabled, getDisabled, getStatus } = require('../controllers/admin-attendence')
router.get('/enable', getEnabled);
router.get('/disable', getDisabled);
router.get('/status', getStatus);

module.exports = router