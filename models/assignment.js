const mongoose = require('mongoose');

// Define the assignment schema
const assignmentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    course: {
        type: String,
        required: true
    },

    dueDate: {
        type: Date,
        required: true
    },

    description: {
        type: String
    },

    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Completed'],
        default:'Pending'
    }
})

// Create and export the assignment model
module.exports = mongoose.model('Assignment', assignmentSchema);