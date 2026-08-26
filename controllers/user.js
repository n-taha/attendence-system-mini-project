const userService = require('../services/user')
const error = require('../utils/error')
const authService = require('../services/auth')
const getAllUser = async (req, res, next) => {
    /**
     * TODO: Filter , Sort, Pagination, Select
     */

    try {
        const users = await userService.findAllUser();
        res.status(200).json(users);
    } catch (err) {
        next(err)
    }
};

const getUserById = async (req, res, next) => {
    const userId = req.params.userId;
    try {
        const user = await userService.findUserByProperty('_id', userId);
        if (!user) {
            throw error('User Not Found', 404)
        }
        return res.status(200).json(user);
    } catch (err) {
        next(err)
    }
}

const postUser = async (req, res, next) => {
    const { name, email, password, roles, accountStatus } = req.body;
    try {
        const user = await authService.registerService({ name, email, password, roles, accountStatus });
        return res.status(201).json({message: 'User Created Successfully', user})
    } catch (e) {
        next(e)
    }
 };

const putUserById = async (req, res, next) => {
    const { userId } = req.params;
    const { name, email, roles, accountStatus } = req.body;
    try {
        const user = await userService.findUserByProperty('_id', userId);
        if (!user) {
            throw error('User Not Found')
        }
        const updatedUser = await userService.updateUserById(user._id, { name, email, roles, accountStatus });
        return res.status(200).json(updatedUser)
    } catch (e) {
        next(e)
    }
};

const patchUserById = async (req, res, next) => {
    const { userId } = req.params;
    const { name, roles, accountStatus } = req.body;
    try {
        const user = await userService.findUserByProperty('_id', userId);
        if (!user) {
            throw error('User Not Found');
        }
        user.name = name ?? user.name;
        user.roles = roles ?? user.roles;
        user.accountStatus = accountStatus ?? user.accountStatus;
        await user.save();
        return res.status(200).json({ message: 'User Updated Successfully', user });
    } catch(e) {
        next(e)
    }
};

const deleteUserById = async (req, res, next) => {
    const userId  = req.params.userId;
    try {
        const user = await userService.findUserByProperty('_id', userId);
        console.log(user)
        if (!user) {
            throw error('User is not found', 404)
        }
        await user.deleteOne()
        return res.status(203).json({ 'message': 'User Deleted Successfully' });
    } catch (e) {
        next(e)
    }
 };

module.exports = {
    getAllUser,
    getUserById,
    postUser,
    putUserById,
    patchUserById,
    deleteUserById
}