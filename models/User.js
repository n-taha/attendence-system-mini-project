const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 20
    },
    email: {
        type: String,
        required: true,
        minlength: 5,
        validate: {
            validator: function (v) {
                return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v)
            },
            message: prop => `Invalid Email ${prop.value}`
        }
    },
    roles: {
        type: [String],
        required: true,
        default: ['STUDENT']
    },
    password: {
        type: String,
        minlength: [6, 'Password Is Too Short'],
        required: true
    },
    accountStatus: {
        type: String,
        enum: ['PENDING', 'ACTIVE', 'REJECTED'],
        default: 'PENDING',
        required: true
    }
})

const User = mongoose.model('User', userSchema)
module.exports = User