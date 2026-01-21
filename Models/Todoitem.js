const mongoose = require('mongoose');


const todoItemSchema = new mongoose.Schema({
    
    task: {
        type: String,
        required: true
    },
    date: Date,
    completed: {
        type: Boolean,
        default: false
    },
    timestamp: {
        type: Date,
        default: Date.now
    }

});


const TodoItem = mongoose.model('TodoItem', todoItemSchema);

module.exports = TodoItem;