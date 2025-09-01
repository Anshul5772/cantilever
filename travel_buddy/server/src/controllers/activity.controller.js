import Activity from '../models/Activity.js';
import ChatRoom from '../models/ChatRoom.js';

export const createActivity = async (req, res, next) => {
    try {
        const activityData = {
            ...req.body,
            organizer: req.user._id
        };

        const activity = await Activity.create(activityData);

        // Create chat room for the activity
        await ChatRoom.create({
            activityId: activity._id,
            participants: [req.user._id]
        });

        await activity.populate('organizer', 'username profilePicURL');

        res.status(201).json({
            success: true,
            message: 'Activity created successfully',
            activity
        });
    } catch (error) {
        next(error);
    }
};

export const getActivities = async (req, res, next) => {
    try {
        const {
            lat,
            lng,
            radius = 10, // km
            category,
            dateFrom,
            dateTo,
            limit = 20,
            page = 1
        } = req.query;

        let query = { status: 'active', dateTime: { $gte: new Date() } };

        // Location filter
        if (lat && lng) {
            query.location = {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [parseFloat(lng), parseFloat(lat)]
                    },
                    $maxDistance: radius * 1000 // Convert km to meters
                }
            };
        }

        // Category filter
        if (category) {
            query.category = category;
        }

        // Date range filter
        if (dateFrom) {
            query.dateTime.$gte = new Date(dateFrom);
        }
        if (dateTo) {
            query.dateTime.$lte = new Date(dateTo);
        }

        const skip = (page - 1) * limit;

        const activities = await Activity.find(query)
            .populate('organizer', 'username profilePicURL')
            .populate('participants.user', 'username profilePicURL')
            .sort({ dateTime: 1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Activity.countDocuments(query);

        res.json({
            success: true,
            activities,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        next(error);
    }
};

export const getActivity = async (req, res, next) => {
    try {
        const activity = await Activity.findById(req.params.id)
            .populate('organizer', 'username profilePicURL bio')
            .populate('participants.user', 'username profilePicURL')
            .populate('pendingRequests.user', 'username profilePicURL');

        if (!activity) {
            return res.status(404).json({
                success: false,
                message: 'Activity not found'
            });
        }

        res.json({
            success: true,
            activity
        });
    } catch (error) {
        next(error);
    }
};

export const joinActivity = async (req, res, next) => {
    try {
        const activity = await Activity.findById(req.params.id);

        if (!activity) {
            return res.status(404).json({
                success: false,
                message: 'Activity not found'
            });
        }

        // Check if user is organizer
        if (activity.organizer.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: 'Cannot join your own activity'
            });
        }

        // Check if already joined
        const alreadyJoined = activity.participants.some(
            p => p.user.toString() === req.user._id.toString()
        );

        if (alreadyJoined) {
            return res.status(400).json({
                success: false,
                message: 'Already joined this activity'
            });
        }

        // Check if activity is full
        if (activity.participants.length >= activity.participantLimit) {
            return res.status(400).json({
                success: false,
                message: 'Activity is full'
            });
        }

        // Add participant
        activity.participants.push({
            user: req.user._id,
            status: 'joined'
        });

        await activity.save();

        // Add to chat room
        await ChatRoom.findOneAndUpdate(
            { activityId: activity._id },
            { $addToSet: { participants: req.user._id } }
        );

        await activity.populate('participants.user', 'username profilePicURL');

        res.json({
            success: true,
            message: 'Successfully joined activity',
            activity
        });
    } catch (error) {
        next(error);
    }
};

export const leaveActivity = async (req, res, next) => {
    try {
        const activity = await Activity.findById(req.params.id);

        if (!activity) {
            return res.status(404).json({
                success: false,
                message: 'Activity not found'
            });
        }

        // Remove participant
        activity.participants = activity.participants.filter(
            p => p.user.toString() !== req.user._id.toString()
        );

        await activity.save();

        // Remove from chat room
        await ChatRoom.findOneAndUpdate(
            { activityId: activity._id },
            { $pull: { participants: req.user._id } }
        );

        res.json({
            success: true,
            message: 'Successfully left activity'
        });
    } catch (error) {
        next(error);
    }
};
// Add this function to the existing activity.controller.js file

export const deleteActivity = async (req, res, next) => {
    try {
        const activity = await Activity.findById(req.params.id);

        if (!activity) {
            return res.status(404).json({
                success: false,
                message: 'Activity not found'
            });
        }

        // Check if user is the organizer
        if (activity.organizer.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Only the organizer can delete this activity'
            });
        }

        // Check if activity has already started (optional protection)
        if (new Date(activity.dateTime) <= new Date()) {
            return res.status(400).json({
                success: false,
                message: 'Cannot delete an activity that has already started'
            });
        }

        // Delete associated chat room
        await ChatRoom.findOneAndDelete({ activityId: activity._id });

        // Delete the activity
        await Activity.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: 'Activity deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};
