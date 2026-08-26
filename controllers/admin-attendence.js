const { attendence } = require('../services/admin-attendence')
const { addMinutes, isAfter } = require('date-fns')
const error = require('../utils/error');
const AdminAttendence = require('../models/AdminAttendence');
const getEnabled = async (req, res, next) => {
	try {
		const attendenceIsExist = await AdminAttendence.findOne({
      status: "RUNNING",
		});

		if (attendenceIsExist) {
			throw error('RUNNING Attendence is Avaiable', 400)
		};
		const adminAttendence = attendence();
		await adminAttendence.save()
		return res.status(201).json({message: 'Attendence Created', adminAttendence})
	} catch(e) {
		next(e)
	}
};

const getStatus = async (req, res, next) => {
	try {
		const attendenceIsExist = await AdminAttendence.findOne({ status: 'RUNNING' });
		if (!attendenceIsExist) {
			throw error('No Running Attendence is exist', 400)
		}

		const started = addMinutes(new Date(attendenceIsExist.createdAt), attendenceIsExist.timeLimit)
		if (isAfter(new Date(), started)) {
			attendenceIsExist.status = 'COMPLETED';
			await attendenceIsExist.save()
		}

		return res.status(200).json(attendenceIsExist)
	} catch (e) {
		next(e)
	}
}

const getDisabled = async (req, res, next) => {
	try {
		const attendenceIsExist = await AdminAttendence.findOne({ status: 'RUNNING' });
		if (!attendenceIsExist) {
			throw error('No Running Attendence', 400);
		}
		attendenceIsExist.status = 'COMPLETED';
		await attendenceIsExist.save()
		return res.status(200).json(attendenceIsExist)
	} catch (e) {
		next(e)
	}
};

module.exports = {
	getEnabled,
	getDisabled,
	getStatus
}