const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    category: {
        type: String,
        enum: ['Frontend', 'Backend', 'Fullstack', 'DevOps', 'Data Science', 'Mobile', 'AI/ML', 'Cybersecurity']
    },
    description: String,
    salaryRange: String,
    requiredSkills: [String],
    niceToHaveSkills: [String],
    experienceLevel: {
        type: String,
        enum: ['Entry', 'Mid', 'Senior']
    },
    growthPotential: {
        type: Number,
        min: 1,
        max: 10
    }
});

module.exports = mongoose.model('Career', careerSchema);