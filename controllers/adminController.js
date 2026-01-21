const User = require('../Models/User');
const Card = require('../Models/Card');

// @desc    Get all users (Admin only)
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().select('-password');
        
        res.status(200).json({
            success: true,
            message: 'Users fetched successfully',
            data: users,
            count: users.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch users',
            error: error.message
        });
    }
};

// @desc    Get all cards (Admin only - can see all users' cards)
// @route   GET /api/admin/cards
// @access  Private/Admin
exports.getAllCards = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 12;
        const skip = (page - 1) * limit;
        
        const search = req.query.search || '';
        const status = req.query.status || '';
        const priority = req.query.priority || '';
        const userId = req.query.userId || '';
        const sortBy = req.query.sortBy || 'createdAt';
        const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

        // Build query (Admin can see all cards)
        let query = {};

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

        // Filter by user
        if (userId) {
            query.userId = userId;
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
            .populate('userId', 'name email')
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .lean();

        const total = await Card.countDocuments(query);
        const totalPages = Math.ceil(total / limit);

        res.status(200).json({
            success: true,
            message: 'All cards fetched successfully',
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

// @desc    Update user role (Admin only)
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
exports.updateUserRole = async (req, res, next) => {
    try {
        const { role } = req.body;
        const { id } = req.params;

        if (!role || !['User', 'Admin'].includes(role)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid role. Must be User or Admin'
            });
        }

        // Prevent admin from removing their own admin role
        if (id === req.user._id.toString() && role === 'User') {
            return res.status(400).json({
                success: false,
                message: 'You cannot remove your own admin role'
            });
        }

        const user = await User.findByIdAndUpdate(
            id,
            { role },
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'User role updated successfully',
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update user role',
            error: error.message
        });
    }
};

// @desc    Delete user (Admin only)
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        // Prevent admin from deleting themselves
        if (id === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: 'You cannot delete your own account'
            });
        }

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Delete all cards of this user
        await Card.deleteMany({ userId: id });

        // Delete user
        await User.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: 'User and all associated cards deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete user',
            error: error.message
        });
    }
};
