const Card = require('../Models/Card');
const { validationResult } = require('express-validator');

// @desc    Create new card
// @route   POST /api/cards
// @access  Private
exports.createCard = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }

        const { title, shortDescription, fullDescription, status, priority, image, userId } = req.body;

        // Admin can assign tasks to other users, regular users can only create for themselves
        const assignedUserId = req.user.role === 'Admin' && userId ? userId : req.user._id;
        
        // Track who assigned/created the card
        // If admin assigns to someone else, assignedBy = admin, otherwise null (self-created)
        const assignedBy = (req.user.role === 'Admin' && userId && userId !== req.user._id.toString()) 
            ? req.user._id 
            : null;

        const card = await Card.create({
            title,
            shortDescription,
            fullDescription,
            status: status || 'Pending',
            priority: priority || 'Medium',
            image: image || null,
            userId: assignedUserId,
            assignedBy: assignedBy
        });

        res.status(201).json({
            success: true,
            message: 'Card created successfully',
            data: card
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create card',
            error: error.message
        });
    }
};

// @desc    Get all cards with pagination, search, filter
// @route   GET /api/cards
// @access  Private
exports.getCards = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 12;
        const skip = (page - 1) * limit;
        
        const search = req.query.search || '';
        const status = req.query.status || '';
        const priority = req.query.priority || '';
        const sortBy = req.query.sortBy || 'createdAt';
        const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

        // Build query
        let query = { userId: req.user._id };

        // Search by title, shortDescription, or fullDescription
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { shortDescription: { $regex: search, $options: 'i' } },
                { fullDescription: { $regex: search, $options: 'i' } }
            ];
        }

        // Filter by status
        if (status && ['Active', 'Pending', 'Completed'].includes(status)) {
            query.status = status;
        }

        // Filter by priority
        if (priority && ['Low', 'Medium', 'High'].includes(priority)) {
            query.priority = priority;
        }

        // Build sort object
        const sort = {};
        if (sortBy === 'title') {
            sort.title = sortOrder;
        } else if (sortBy === 'createdAt') {
            sort.createdAt = sortOrder;
        } else if (sortBy === 'priority') {
            sort.priority = sortOrder;
        } else {
            sort.createdAt = -1;
        }

        // Execute query
        const cards = await Card.find(query)
            .populate('assignedBy', 'name email')
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .lean();

        const total = await Card.countDocuments(query);
        const totalPages = Math.ceil(total / limit);

        res.status(200).json({
            success: true,
            message: 'Cards fetched successfully',
            data: {
                cards,
                pagination: {
                    currentPage: page,
                    totalPages,
                    totalItems: total,
                    itemsPerPage: limit,
                    hasNextPage: page < totalPages,
                    hasPrevPage: page > 1
                }
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch cards',
            error: error.message
        });
    }
};

// @desc    Get single card
// @route   GET /api/cards/:id
// @access  Private
exports.getCard = async (req, res, next) => {
    try {
        const card = await Card.findById(req.params.id).populate('assignedBy', 'name email');

        if (!card) {
            return res.status(404).json({
                success: false,
                message: 'Card not found'
            });
        }

        // Check if user owns the card or is admin
        if (card.userId.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to access this card'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Card fetched successfully',
            data: card
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch card',
            error: error.message
        });
    }
};

// @desc    Update card
// @route   PUT /api/cards/:id
// @access  Private
exports.updateCard = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }

        let card = await Card.findById(req.params.id);

        if (!card) {
            return res.status(404).json({
                success: false,
                message: 'Card not found'
            });
        }

        // Check if user owns the card or is admin
        if (card.userId.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this card'
            });
        }

        // If card was assigned by admin, regular user cannot edit it (but can update status)
        if (card.assignedBy && 
            card.assignedBy.toString() !== req.user._id.toString() && 
            card.userId.toString() === req.user._id.toString() && 
            req.user.role !== 'Admin') {
            // Allow status update only
            const allowedFields = ['status'];
            const updateData = {};
            allowedFields.forEach(field => {
                if (req.body[field] !== undefined) {
                    updateData[field] = req.body[field];
                }
            });
            
            if (Object.keys(updateData).length === 0) {
                return res.status(403).json({
                    success: false,
                    message: 'You can only update status of tasks assigned by admin'
                });
            }

            card = await Card.findByIdAndUpdate(
                req.params.id,
                updateData,
                {
                    new: true,
                    runValidators: true
                }
            ).populate('assignedBy', 'name email');

            return res.status(200).json({
                success: true,
                message: 'Card status updated successfully',
                data: card
            });
        }

        const { title, shortDescription, fullDescription, status, priority, image } = req.body;

        // Build update object with only provided fields
        const updateData = {};
        if (title !== undefined) updateData.title = title;
        if (shortDescription !== undefined) updateData.shortDescription = shortDescription;
        if (fullDescription !== undefined) updateData.fullDescription = fullDescription;
        if (status !== undefined) updateData.status = status;
        if (priority !== undefined) updateData.priority = priority;
        if (image !== undefined) updateData.image = image || null;

        card = await Card.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).populate('assignedBy', 'name email');

        res.status(200).json({
            success: true,
            message: 'Card updated successfully',
            data: card
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update card',
            error: error.message
        });
    }
};

// @desc    Delete card
// @route   DELETE /api/cards/:id
// @access  Private
exports.deleteCard = async (req, res, next) => {
    try {
        const card = await Card.findById(req.params.id);

        if (!card) {
            return res.status(404).json({
                success: false,
                message: 'Card not found'
            });
        }

        // Check if user owns the card or is admin
        if (card.userId.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this card'
            });
        }

        // If card was assigned by admin, regular user cannot delete it
        if (card.assignedBy && 
            card.assignedBy.toString() !== req.user._id.toString() && 
            card.userId.toString() === req.user._id.toString() && 
            req.user.role !== 'Admin') {
            return res.status(403).json({
                success: false,
                message: 'You cannot delete a task assigned to you by admin'
            });
        }

        await Card.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Card deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete card',
            error: error.message
        });
    }
};
