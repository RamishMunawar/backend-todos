const TodoItem = require('../Models/Todoitem');

exports.createTodoItem = async (req, res, next) => {
    try {
        const { task, date } = req.body;
        console.log('Received data:', { task, date });
        
        if (!task) {
            return res.status(400).json({ error: 'Task is required' });
        }
        
        const todoItem = new TodoItem({ task, date });
        const savedItem = await todoItem.save();
        console.log('Todo item saved:', savedItem);
        res.status(201).json(savedItem);
    } catch (error) {
        console.error('Error creating todo item:', error);
        res.status(500).json({ error: 'Failed to create todo item', message: error.message });
    }
}


exports.getTodoItems = async (req, res, next) => {
    try {
        const todoItems = await TodoItem.find();
        console.log('Todo items fetched:', todoItems);
        res.status(200).json(todoItems);
    } catch (error) {
        console.error('Error fetching todo items:', error);
        res.status(500).json({ error: 'Failed to fetch todo items', message: error.message });
    }
}


exports.deleteTodoItem = async (req, res, next) => {
    try {
        const { id } = req.params;
        console.log('Deleting todo item with id:', id);
        
        if (!id) {
            return res.status(400).json({ error: 'ID is required' });
        }
        
        const deletedItem = await TodoItem.findByIdAndDelete(id);
        
        if (!deletedItem) {
            return res.status(404).json({ error: 'Todo item not found' });
        }
        
        console.log('Todo item deleted successfully:', deletedItem);
        res.status(200).json({ message: 'Todo item deleted successfully', deletedItem });
    } catch (error) {
        console.error('Error deleting todo item:', error);
        res.status(500).json({ error: 'Failed to delete todo item', message: error.message });
    }
}


exports.updateTodoItem = async (req, res, next) => {
    try {
        const { id } = req.params;
        console.log('Updating todo item with id:', id);
        
        // First get the current item to toggle completed status
        const currentItem = await TodoItem.findById(id);
        if (!currentItem) {
            return res.status(404).json({ error: 'Todo item not found' });
        }
        
        // Toggle completed status
        const updatedItem = await TodoItem.findByIdAndUpdate(
            id, 
            { completed: !currentItem.completed }, 
            { new: true }
        );
        console.log('Todo item updated:', updatedItem);
        res.status(200).json(updatedItem);
    } catch (error) {
        console.error('Error updating todo item:', error);
        res.status(500).json({ error: 'Failed to update todo item', message: error.message });
    }
}

exports.editTodoItem = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { task, date } = req.body;
        console.log('Editing todo item with id:', id, 'Data:', { task, date });
        
        if (!id) {
            return res.status(400).json({ error: 'ID is required' });
        }
        
        if (!task) {
            return res.status(400).json({ error: 'Task is required' });
        }
        
        const updatedItem = await TodoItem.findByIdAndUpdate(
            id,
            { task, date },
            { new: true, runValidators: true }
        );
        
        if (!updatedItem) {
            return res.status(404).json({ error: 'Todo item not found' });
        }
        
        console.log('Todo item edited successfully:', updatedItem);
        res.status(200).json(updatedItem);
    } catch (error) {
        console.error('Error editing todo item:', error);
        res.status(500).json({ error: 'Failed to edit todo item', message: error.message });
    }
}