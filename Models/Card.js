const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [100, 'Title cannot exceed 100 characters']
    },
    shortDescription: {
        type: String,
        required: [true, 'Short description is required'],
        trim: true,
        maxlength: [200, 'Short description cannot exceed 200 characters']
    },
    fullDescription: {
        type: String,
        required: [true, 'Full description is required'],
        trim: true,
        maxlength: [2000, 'Full description cannot exceed 2000 characters']
    },
    status: {
        type: String,
        enum: ['Active', 'Pending', 'Completed'],
        default: 'Pending',
        required: true
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium',
        required: true
    },
    image: {
        type: String,
        default: null
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required']
    },
    assignedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    }
}, {
    timestamps: true
});

// Index for efficient queries
cardSchema.index({ userId: 1, createdAt: -1 });
cardSchema.index({ status: 1 });
cardSchema.index({ priority: 1 });
cardSchema.index({ title: 'text' });

const Card = mongoose.model('Card', cardSchema);
module.exports = Card;
