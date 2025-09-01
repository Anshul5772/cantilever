import React from 'react'
import { Link } from 'react-router-dom'
import {
    MapPinIcon,
    CalendarIcon,
    UsersIcon,
    ClockIcon
} from '@heroicons/react/24/outline'
import { format, isToday, isTomorrow } from 'date-fns'

const ActivityCard = ({ activity, onJoin, onDelete, showActions = true, currentUser }) => {
    const formatDate = (date) => {
        const activityDate = new Date(date)
        if (isToday(activityDate)) {
            return `Today at ${format(activityDate, 'HH:mm')}`
        }
        if (isTomorrow(activityDate)) {
            return `Tomorrow at ${format(activityDate, 'HH:mm')}`
        }
        return format(activityDate, 'MMM dd, HH:mm')
    }

    const getCategoryColor = (category) => {
        const colors = {
            dining: 'bg-orange-100 text-orange-800',
            hiking: 'bg-green-100 text-green-800',
            sightseeing: 'bg-blue-100 text-blue-800',
            nightlife: 'bg-purple-100 text-purple-800',
            sports: 'bg-red-100 text-red-800',
            culture: 'bg-indigo-100 text-indigo-800',
            shopping: 'bg-pink-100 text-pink-800',
            coworking: 'bg-gray-100 text-gray-800',
            other: 'bg-yellow-100 text-yellow-800'
        }
        return colors[category] || colors.other
    }
    const isOrganizer = currentUser && activity.organizer._id === currentUser._id
    return (
        <div className="card hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <span className={`badge ${getCategoryColor(activity.category)}`}>
                            {activity.category}
                        </span>
                        {activity.cost?.amount && (
                            <span className="badge badge-gray">
                                ${activity.cost.amount} {activity.cost.currency}
                            </span>
                        )}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                        {activity.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {activity.description}
                    </p>
                </div>
            </div>

            <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                    <CalendarIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                    {formatDate(activity.dateTime)}
                </div>

                <div className="flex items-center text-sm text-gray-600">
                    <ClockIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                    {activity.duration}h duration
                </div>

                <div className="flex items-center text-sm text-gray-600">
                    <MapPinIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="truncate">{activity.location.address}</span>
                </div>

                <div className="flex items-center text-sm text-gray-600">
                    <UsersIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                    {activity.participants?.length || 0} / {activity.participantLimit} participants
                </div>
            </div>

            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <img
                        className="h-8 w-8 rounded-full object-cover"
                        src={activity.organizer?.profilePicURL || `https://ui-avatars.com/api/?name=${activity.organizer?.username}&background=3b82f6&color=ffffff`}
                        alt={activity.organizer?.username}
                    />
                    <span className="ml-2 text-sm text-gray-600">
                        by {activity.organizer?.username}
                    </span>
                </div>

                {showActions && (
                    <div className="flex gap-2">
                        <Link
                            to={`/activities/${activity._id}`}
                            className="btn btn-secondary text-xs px-3 py-1"
                        >
                            View Details
                        </Link>
                        {onJoin && (
                            <button
                                onClick={() => onJoin(activity._id)}
                                className="btn btn-primary text-xs px-3 py-1"
                            >
                                Join
                            </button>
                        )}
                    </div>
                )}
            </div>

            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <img
                        className="h-8 w-8 rounded-full object-cover"
                        src={activity.organizer?.profilePicURL || `https://ui-avatars.com/api/?name=${activity.organizer?.username}&background=3b82f6&color=ffffff`}
                        alt={activity.organizer?.username}
                    />
                    <span className="ml-2 text-sm text-gray-600">
                        by {activity.organizer?.username}
                    </span>
                </div>

                {showActions && (
                    <div className="flex gap-2">
                        <Link
                            to={`/activities/${activity._id}`}
                            className="btn btn-secondary text-xs px-3 py-1"
                        >
                            View Details
                        </Link>

                        {!isOrganizer && onJoin && (
                            <button
                                onClick={() => onJoin(activity._id)}
                                className="btn btn-primary text-xs px-3 py-1"
                            >
                                Join
                            </button>
                        )}

                        {isOrganizer && onDelete && (
                            <button
                                onClick={() => onDelete(activity._id)}
                                className="btn btn-danger text-xs px-3 py-1"
                            >
                                Delete
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ActivityCard
