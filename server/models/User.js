const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    currentPosition: {
        type: String,
        required: true
    },
    currentLength: {
        type: Number,
        required: true
    },
    currentTechnologies: {
        type: String,
        required: true
    },
    workHistory: [{
        name: String,
        position: String
    }],
    image_url: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Resume', resumeSchema);
