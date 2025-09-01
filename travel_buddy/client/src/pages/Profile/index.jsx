import React, { useState } from 'react'
import Navbar from '../../components/Navbar'
import { useAuth } from '../../hooks/useAuth'
import toast from 'react-hot-toast'
import { CameraIcon, MapPinIcon, GlobeAltIcon } from '@heroicons/react/24/outline'

const Profile = () => {
    const { user, updateProfile } = useAuth()
    const [isEditing, setIsEditing] = useState(false)
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        username: user?.username || '',
        bio: user?.bio || '',
        profilePicURL: user?.profilePicURL || '',
        interests: user?.interests?.join(', ') || '',
        languages: user?.languages?.join(', ') || '',
        currentLocation: {
            city: user?.currentLocation?.city || '',
            country: user?.currentLocation?.country || ''
        }
    })

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)

            const updateData = {
                username: formData.username,
                bio: formData.bio,
                profilePicURL: formData.profilePicURL,
                interests: formData.interests.split(',').map(i => i.trim()).filter(i => i),
                languages: formData.languages.split(',').map(l => l.trim()).filter(l => l),
                currentLocation: {
                    ...user?.currentLocation,
                    city: formData.currentLocation.city,
                    country: formData.currentLocation.country
                }
            }

            const result = await updateProfile(updateData)

            if (result.success) {
                setIsEditing(false)
                toast.success('Profile updated successfully!')
            } else {
                toast.error(result.message || 'Failed to update profile')
            }
        } catch (error) {
            toast.error('Failed to update profile')
        } finally {
            setLoading(false)
        }
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target

        if (name.includes('.')) {
            const [parent, child] = name.split('.')
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: value
                }
            }))
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }))
        }
    }

    const handleCancel = () => {
        setFormData({
            username: user?.username || '',
            bio: user?.bio || '',
            profilePicURL: user?.profilePicURL || '',
            interests: user?.interests?.join(', ') || '',
            languages: user?.languages?.join(', ') || '',
            currentLocation: {
                city: user?.currentLocation?.city || '',
                country: user?.currentLocation?.country || ''
            }
        })
        setIsEditing(false)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                    {/* Header */}
                    <div className="px-6 py-4 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
                            {!isEditing && (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="btn btn-primary"
                                >
                                    Edit Profile
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="p-6">
                        <form onSubmit={handleSubmit}>
                            {/* Profile Picture & Basic Info */}
                            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                                <div className="relative">
                                    <img
                                        className="h-24 w-24 rounded-full object-cover border-4 border-white shadow-lg"
                                        src={formData.profilePicURL || `https://ui-avatars.com/api/?name=${formData.username}&background=3b82f6&color=ffffff&size=96`}
                                        alt={formData.username}
                                    />
                                    {isEditing && (
                                        <div className="absolute inset-0 rounded-full bg-black bg-opacity-50 flex items-center justify-center">
                                            <CameraIcon className="h-6 w-6 text-white" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                                                Username
                                            </label>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    id="username"
                                                    name="username"
                                                    value={formData.username}
                                                    onChange={handleInputChange}
                                                    className="input"
                                                    required
                                                />
                                            ) : (
                                                <p className="text-lg font-medium text-gray-900">{user?.username}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Email
                                            </label>
                                            <p className="text-gray-600">{user?.email}</p>
                                        </div>
                                    </div>

                                    {isEditing && (
                                        <div className="mt-4">
                                            <label htmlFor="profilePicURL" className="block text-sm font-medium text-gray-700 mb-1">
                                                Profile Picture URL
                                            </label>
                                            <input
                                                type="url"
                                                id="profilePicURL"
                                                name="profilePicURL"
                                                value={formData.profilePicURL}
                                                onChange={handleInputChange}
                                                className="input"
                                                placeholder="https://example.com/photo.jpg"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Bio */}
                            <div className="mb-6">
                                <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                                    Bio
                                </label>
                                {isEditing ? (
                                    <textarea
                                        id="bio"
                                        name="bio"
                                        rows={4}
                                        value={formData.bio}
                                        onChange={handleInputChange}
                                        className="input resize-none"
                                        placeholder="Tell others about yourself..."
                                        maxLength={500}
                                    />
                                ) : (
                                    <p className="text-gray-600 whitespace-pre-wrap">
                                        {user?.bio || 'No bio added yet.'}
                                    </p>
                                )}
                            </div>

                            {/* Location */}
                            <div className="mb-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                                    <MapPinIcon className="h-5 w-5 mr-2" />
                                    Current Location
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="currentLocation.city" className="block text-sm font-medium text-gray-700 mb-1">
                                            City
                                        </label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                id="currentLocation.city"
                                                name="currentLocation.city"
                                                value={formData.currentLocation.city}
                                                onChange={handleInputChange}
                                                className="input"
                                                placeholder="e.g., Paris"
                                            />
                                        ) : (
                                            <p className="text-gray-600">{user?.currentLocation?.city || 'Not specified'}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="currentLocation.country" className="block text-sm font-medium text-gray-700 mb-1">
                                            Country
                                        </label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                id="currentLocation.country"
                                                name="currentLocation.country"
                                                value={formData.currentLocation.country}
                                                onChange={handleInputChange}
                                                className="input"
                                                placeholder="e.g., France"
                                            />
                                        ) : (
                                            <p className="text-gray-600">{user?.currentLocation?.country || 'Not specified'}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Interests */}
                            <div className="mb-6">
                                <label htmlFor="interests" className="block text-sm font-medium text-gray-700 mb-2">
                                    Interests
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        id="interests"
                                        name="interests"
                                        value={formData.interests}
                                        onChange={handleInputChange}
                                        className="input"
                                        placeholder="e.g., photography, hiking, food tours, nightlife"
                                    />
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {user?.interests?.length > 0 ? (
                                            user.interests.map((interest, index) => (
                                                <span key={index} className="badge badge-primary">
                                                    {interest}
                                                </span>
                                            ))
                                        ) : (
                                            <p className="text-gray-500">No interests added yet.</p>
                                        )}
                                    </div>
                                )}
                                {isEditing && (
                                    <p className="text-xs text-gray-500 mt-1">Separate interests with commas</p>
                                )}
                            </div>

                            {/* Languages */}
                            <div className="mb-8">
                                <label htmlFor="languages" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                    <GlobeAltIcon className="h-4 w-4 mr-1" />
                                    Languages
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        id="languages"
                                        name="languages"
                                        value={formData.languages}
                                        onChange={handleInputChange}
                                        className="input"
                                        placeholder="e.g., English, French, Spanish"
                                    />
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {user?.languages?.length > 0 ? (
                                            user.languages.map((language, index) => (
                                                <span key={index} className="badge badge-gray">
                                                    {language}
                                                </span>
                                            ))
                                        ) : (
                                            <p className="text-gray-500">No languages added yet.</p>
                                        )}
                                    </div>
                                )}
                                {isEditing && (
                                    <p className="text-xs text-gray-500 mt-1">Separate languages with commas</p>
                                )}
                            </div>

                            {/* Action Buttons */}
                            {isEditing && (
                                <div className="flex justify-end space-x-4">
                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        className="btn btn-secondary"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn btn-primary"
                                    >
                                        {loading ? (
                                            <>
                                                <div className="spinner mr-2" />
                                                Saving...
                                            </>
                                        ) : (
                                            'Save Changes'
                                        )}
                                    </button>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile
