const StudentAttendence = require('../models/StudentAttendence');
const AdminAttendence = require('../models/AdminAttendence');
const { addMinutes, isAfter } = require('date-fns')
const error = require('../utils/error');

const getAttendence = async (req, res, next) => {
	try {
		const adminAttendenceId = req.params.id;
    const adminAttendence = await AdminAttendence.findById(adminAttendenceId);
    if (!adminAttendence) {
      throw error("Invalid Attendence Id");
    }

    if (adminAttendence.status === "COMPLETED") {
      throw error("Attendence Is Already Completed");
		}

		let attendence = StudentAttendence.find({ adminAttendence: adminAttendenceId, user: req.user._id });

		if (attendence) {
			throw error('You Already Registered', 400)
		}

	  attendence = new StudentAttendence({
			user: req.user._id,
			adminAttendence: adminAttendenceId
		})

		await attendence.save()

		return res.status(201).json(attendence)

	} catch (e) {
		next(e)
	}
}

const getAttendenceStatus = async (req, res, next) => {
	try {
		const running = await AdminAttendence.findOne({ status: 'RUNNING' });
		if (!running) {
			throw error('No Running Status', 400);
		}

		const started = addMinutes(new Date(running.createdAt), running.timeLimit);
		if (isAfter(new Date(), started)) {
			running.status = 'COMPLETED';
		  await running.save()
		}

		return res.status(200).json(running)

	} catch (e) {
		next(e)
	}
}

module.exports = {
	getAttendence,
	getAttendenceStatus
}

// TODO: Check Student Attendence And Status API