const User = require('../models/User');
const error = require('../utils/error');


function findAllUser(){
    return User.find({})
}

function findUserByProperty(key, value) {
    if (key === '_id'){
        return User.findById(value)
    }
    return User.findOne({ [key]: value });
}

function createNewUser({name, email, password, roles, accountStatus}) {
    const user = new User({ name, email, password, roles: roles ? roles : ['STUDENT'], accountStatus: accountStatus ? accountStatus : 'PENDING' });

    return user.save()
}

function updateUserById(userId, data) {
    const email = data.email;
    const user = findUserByProperty('email', email);
    if (user) {
        throw error('Email Already in use', 400);
    }
    return User.findByIdAndUpdate(userId, { ...data }, { new: true });
}

module.exports = { findUserByProperty, createNewUser, findAllUser, updateUserById }