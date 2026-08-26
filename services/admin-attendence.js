const AdminAttendence = require('../models/AdminAttendence')

const attendence = () => {
	const attendence = new AdminAttendence({timeLimit: 1})
	return attendence
}

module.exports = { attendence, }