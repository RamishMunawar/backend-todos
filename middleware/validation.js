const { body } = require('express-validator');

// Card validation rules for creation
exports.validateCard = [
    body('title')
        .trim()
        .notEmpty().withMessage('Title is required')
        .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
    
    body('shortDescription')
        .trim()
        .notEmpty().withMessage('Short description is required')
        .isLength({ max: 200 }).withMessage('Short description cannot exceed 200 characters'),
    
    body('fullDescription')
        .trim()
        .notEmpty().withMessage('Full description is required')
        .isLength({ max: 2000 }).withMessage('Full description cannot exceed 2000 characters'),
    
    body('status')
        .optional()
        .isIn(['Active', 'Pending', 'Completed']).withMessage('Status must be Active, Pending, or Completed'),
    
    body('priority')
        .optional()
        .isIn(['Low', 'Medium', 'High']).withMessage('Priority must be Low, Medium, or High'),
    
    body('image')
        .optional()
        .isString().withMessage('Image must be a string')
];

// Card validation rules for update (all fields optional except those being updated)
exports.validateCardUpdate = [
    body('title')
        .optional({ values: 'falsy' })
        .trim()
        .notEmpty().withMessage('Title cannot be empty')
        .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
    
    body('shortDescription')
        .optional({ values: 'falsy' })
        .trim()
        .notEmpty().withMessage('Short description cannot be empty')
        .isLength({ max: 200 }).withMessage('Short description cannot exceed 200 characters'),
    
    body('fullDescription')
        .optional({ values: 'falsy' })
        .trim()
        .notEmpty().withMessage('Full description cannot be empty')
        .isLength({ max: 2000 }).withMessage('Full description cannot exceed 2000 characters'),
    
    body('status')
        .optional()
        .isIn(['Active', 'Pending', 'Completed']).withMessage('Status must be Active, Pending, or Completed'),
    
    body('priority')
        .optional()
        .isIn(['Low', 'Medium', 'High']).withMessage('Priority must be Low, Medium, or High'),
    
    body('image')
        .optional({ values: 'falsy' })
        .isString().withMessage('Image must be a string')
];
