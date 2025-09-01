import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Activity title is required'],
        trim: true,
        maxlength: 100
    },
    description: {
        type: String,
        required: [true, 'Activity description is required'],
        trim: true,
        maxlength: 1000
    },
    category: {
        type: String,
        required: true,
        enum: ['dining', 'hiking', 'sightseeing', 'nightlife', 'sports', 'culture', 'shopping', 'coworking', 'other']
    },
    organizer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number],
            required: true // [longitude, latitude]
        },
        address: {
            type: String,
            required: true
        },
        placeName: {
            type: String,
            required: true
        }
    },
    dateTime: {
        type: Date,
        required: [true, 'Activity date and time is required'],
        validate: {
            validator: function (value) {
                return value > new Date();
            },
            message: 'Activity date must be in the future'
        }
    },
    duration: {
        type: Number, // in hours
        default: 2,
        min: 0.5,
        max: 24
    },
    participantLimit: {
        type: Number,
        required: true,
        min: 2,
        max: 50
    },
    participants: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        joinedAt: {
            type: Date,
            default: Date.now
        },
        status: {
            type: String,
            enum: ['joined', 'pending', 'declined'],
            default: 'joined'
        }
    }],
    pendingRequests: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        requestedAt: {
            type: Date,
            default: Date.now
        },
        message: String
    }],
    chatRoomId: {
        type: String,
        default: function () {
            return this._id.toString();
        }
    },
    tags: [{
        type: String,
        trim: true,
        lowercase: true
    }],
    isPrivate: {
        type: Boolean,
        default: false
    },
    requirements: {
        type: String,
        maxlength: 500
    },
    cost: {
        amount: {
            type: Number,
            min: 0
        },
        currency: {
            type: String,
            default: 'USD'
        },
        description: String
    },
    status: {
        type: String,
        enum: ['active', 'cancelled', 'completed'],
        default: 'active'
    }
}, {
    timestamps: true
});

// Create geospatial index
activitySchema.index({ location: '2dsphere' });
activitySchema.index({ dateTime: 1 });
activitySchema.index({ category: 1 });
activitySchema.index({ organizer: 1 });

export default mongoose.model('Activity', activitySchema);
