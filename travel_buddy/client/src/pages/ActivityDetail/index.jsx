import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import ChatBox from '../../components/ChatBox'
import Map from '../../components/Map'
import api from '../../api/axios'
import toast from 'react-hot-toast'
import { useAuth } from '../../hooks/useAuth'
import {
    MapPinIcon,
    CalendarIcon,
    ClockIcon,
    UsersIcon,
    TagIcon,
    CurrencyDollarIcon,
    ExclamationTriangleIcon
} from '@heroicons/react/24/outline'
import { format } from 'date-fns'

const ActivityDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const { user } = useAuth()

    const [activity, setActivity] = useState(null)
    const [loading, setLoading] = useState(true)
    const [joining, setJoining] = useState(false)
    const [leaving, setLeaving] = useState(false)
    const [deleting, setDeleting] = useState(false)

    useEffect(() => {
        if (id) fetchActivity()
    }, [id])

    const fetchActivity = async () => {
        try {
            setLoading(true)
            const { data } = await api.get(`/activities/${id}`)
            setActivity(data.activity)
        } catch (error) {
            console.error(error)
            toast.error('Activity not found')
            navigate('/dashboard')
        } finally {
            setLoading(false)
        }
    }

    const handleJoin = async () => {
        try {
            setJoining(true)
            await api.post(`/activities/${id}/join`)
            toast.success('Successfully joined activity!')
            fetchActivity()
        } catch (error) {
            const message = error.response?.data?.message || 'Failed to join activity'
            toast.error(message)
        } finally {
            setJoining(false)
        }
    }

    const handleLeave = async () => {
        if (!window.confirm('Are you sure you want to leave this activity?')) return

        try {
            setLeaving(true)
            await api.post(`/activities/${id}/leave`)
            toast.success('Left activity successfully')
            fetchActivity()
        } catch (error) {
            const message = error.response?.data?.message || 'Failed to leave activity'
            toast.error(message)
        } finally {
            setLeaving(false)
        }
    }

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this activity? This action cannot be undone.')) return

        try {
            setDeleting(true)
            await api.delete(`/activities/${id}`)
            toast.success('Activity deleted successfully')
            navigate('/dashboard')
        } catch (error) {
            const message = error.response?.data?.message || 'Failed to delete activity'
            toast.error(message)
        } finally {
            setDeleting(false)
        }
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

    const isOrganizer = activity && user && activity.organizer._id === user._id
    const isParticipant = activity && user && activity.participants.some(p => p.user._id === user._id)
    const canJoin = activity && user && !isOrganizer && !isParticipant &&
        activity.participants.length < activity.participantLimit &&
        new Date(activity.dateTime) > new Date()

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <div className="flex items-center justify-center min-h-screen">
                    <div className="text-center">
                        <div className="spinner w-8 h-8 border-4 border-primary-600 mx-auto mb-4" />
                        <p className="text-gray-600">Loading activity...</p>
                    </div>
                </div>
            </div>
        )
    }

    if (!activity) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <div className="text-center py-12">
                    <p className="text-gray-600">Activity not found</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Header */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className={`badge ${getCategoryColor(activity.category)}`}>
                                            {activity.category}
                                        </span>
                                        {activity.cost?.amount && (
                                            <span className="badge badge-gray flex items-center">
                                                <CurrencyDollarIcon className="h-3 w-3 mr-1" />
                                                {activity.cost.amount} {activity.cost.currency}
                                            </span>
                                        )}
                                        {activity.status !== 'active' && (
                                            <span className="badge bg-red-100 text-red-800">
                                                {activity.status}
                                            </span>
                                        )}
                                    </div>

                                    <h1 className="text-3xl font-bold text-gray-900 mb-3">
                                        {activity.title}
                                    </h1>

                                    <p className="text-gray-600 text-lg leading-relaxed">
                                        {activity.description}
                                    </p>
                                </div>
                            </div>

                            {/* Organizer */}
                            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                                <img
                                    className="h-12 w-12 rounded-full object-cover"
                                    src={activity.organizer.profilePicURL || `https://ui-avatars.com/api/?name=${activity.organizer.username}&background=3b82f6&color=ffffff`}
                                    alt={activity.organizer.username}
                                />
                                <div>
                                    <p className="font-medium text-gray-900">
                                        Organized by {activity.organizer.username}
                                    </p>
                                    {activity.organizer.bio && (
                                        <p className="text-sm text-gray-600">{activity.organizer.bio}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Details */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Activity Details</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="flex items-start space-x-3">
                                        <CalendarIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="font-medium text-gray-900">Date & Time</p>
                                            <p className="text-gray-600">
                                                {format(new Date(activity.dateTime), 'EEEE, MMMM do, yyyy')}
                                            </p>
                                            <p className="text-gray-600">
                                                {format(new Date(activity.dateTime), 'h:mm a')}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3">
                                        <ClockIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="font-medium text-gray-900">Duration</p>
                                            <p className="text-gray-600">{activity.duration} hours</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3">
                                        <MapPinIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="font-medium text-gray-900">Location</p>
                                            <p className="text-gray-600">{activity.location.address}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-start space-x-3">
                                        <UsersIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="font-medium text-gray-900">Participants</p>
                                            <p className="text-gray-600">
                                                {activity.participants.length} / {activity.participantLimit} joined
                                            </p>
                                        </div>
                                    </div>

                                    {activity.requirements && (
                                        <div className="flex items-start space-x-3">
                                            <ExclamationTriangleIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                                            <div>
                                                <p className="font-medium text-gray-900">Requirements</p>
                                                <p className="text-gray-600">{activity.requirements}</p>
                                            </div>
                                        </div>
                                    )}

                                    {activity.tags && activity.tags.length > 0 && (
                                        <div className="flex items-start space-x-3">
                                            <TagIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                                            <div>
                                                <p className="font-medium text-gray-900">Tags</p>
                                                <div className="flex flex-wrap gap-1 mt-1">
                                                    {activity.tags.map((tag, index) => (
                                                        <span key={index} className="badge badge-gray text-xs">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">Location</h2>
                            <Map
                                activities={
                                    activity?.location?.lat && activity?.location?.lng
                                        ? [{
                                            ...activity,
                                            location: {
                                                lat: Number(activity.location.lat),
                                                lng: Number(activity.location.lng),
                                                address: activity.location.address
                                            }
                                        }]
                                        : []
                                }
                                center={
                                    activity?.location?.lat && activity?.location?.lng
                                        ? [Number(activity.location.lat), Number(activity.location.lng)]
                                        : undefined
                                }
                                height="300px"
                            />
                        </div>

                        {/* Participants */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">
                                Participants ({activity.participants.length})
                            </h2>

                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {activity.participants.map((participant, index) => (
                                    <div key={participant.user._id || index} className="flex items-center space-x-2">
                                        <img
                                            className="h-8 w-8 rounded-full object-cover"
                                            src={participant.user.profilePicURL || `https://ui-avatars.com/api/?name=${participant.user.username}&background=random`}
                                            alt={participant.user.username}
                                        />
                                        <span className="text-sm text-gray-700 truncate">
                                            {participant.user.username}
                                        </span>
                                    </div>
                                ))}

                                {Array.from({ length: activity.participantLimit - activity.participants.length }).map((_, index) => (
                                    <div key={`empty-${index}`} className="flex items-center space-x-2 opacity-50">
                                        <div className="h-8 w-8 rounded-full bg-gray-200 border-2 border-dashed border-gray-300" />
                                        <span className="text-sm text-gray-400">Open slot</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Action Card */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <div className="text-center mb-4">
                                {canJoin && (
                                    <button
                                        onClick={handleJoin}
                                        disabled={joining}
                                        className="btn btn-primary w-full mb-3"
                                    >
                                        {joining ? (
                                            <>
                                                <div className="spinner mr-2" />
                                                Joining...
                                            </>
                                        ) : 'Join Activity'}
                                    </button>
                                )}

                                {isParticipant && !isOrganizer && (
                                    <button
                                        onClick={handleLeave}
                                        disabled={leaving}
                                        className="btn btn-danger w-full mb-3"
                                    >
                                        {leaving ? (
                                            <>
                                                <div className="spinner mr-2" />
                                                Leaving...
                                            </>
                                        ) : 'Leave Activity'}
                                    </button>
                                )}

                                {isOrganizer && (
                                    <>
                                        <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-md text-sm mb-3">
                                            You are the organizer of this activity
                                        </div>

                                        <button
                                            onClick={handleDelete}
                                            disabled={deleting}
                                            className="btn btn-danger w-full mb-3"
                                        >
                                            {deleting ? (
                                                <>
                                                    <div className="spinner mr-2" />
                                                    Deleting...
                                                </>
                                            ) : 'Delete Activity'}
                                        </button>
                                    </>
                                )}

                                <button
                                    onClick={() => navigate('/dashboard')}
                                    className="btn btn-secondary w-full"
                                >
                                    Back to Dashboard
                                </button>
                            </div>
                        </div>

                        {/* Chat */}
                        {(isParticipant || isOrganizer) && (
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    Activity Chat
                                </h3>
                                <ChatBox
                                    activityId={activity._id}
                                    participants={activity.participants.map(p => p.user)}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ActivityDetail
