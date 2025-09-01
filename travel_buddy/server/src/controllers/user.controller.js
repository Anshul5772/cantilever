import User from '../models/User.js';

export const getNearbyUsers = async (req, res, next) => {
    try {
        const { lat, lng, radius = 10 } = req.query; // radius in km

        if (!lat || !lng) {
            return res.status(400).json({
                success: false,
                message: 'Latitude and longitude are required'
            });
        }

        const users = await User.find({
            _id: { $ne: req.user._id }, // Exclude current user
            isActive: true,
            currentLocation: {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [parseFloat(lng), parseFloat(lat)]
                    },
                    $maxDistance: radius * 1000 // Convert km to meters
                }
            }
        })
            .select('username profilePicURL bio currentLocation interests languages lastSeen')
            .limit(50);

        res.json({
            success: true,
            users
        });
    } catch (error) {
        next(error);
    }
};

export const getUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id)
            .select('username profilePicURL bio currentLocation futureDestinations interests languages createdAt');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            user
        });
    } catch (error) {
        next(error);
    }
};

export const searchUsers = async (req, res, next) => {
    try {
        const { q, limit = 20 } = req.query;

        if (!q) {
            return res.status(400).json({
                success: false,
                message: 'Search query is required'
            });
        }

        const users = await User.find({
            $and: [
                { _id: { $ne: req.user._id } },
                { isActive: true },
                {
                    $or: [
                        { username: { $regex: q, $options: 'i' } },
                        { bio: { $regex: q, $options: 'i' } },
                        { interests: { $in: [new RegExp(q, 'i')] } }
                    ]
                }
            ]
        })
            .select('username profilePicURL bio currentLocation interests')
            .limit(parseInt(limit));

        res.json({
            success: true,
            users
        });
    } catch (error) {
        next(error);
    }
};
