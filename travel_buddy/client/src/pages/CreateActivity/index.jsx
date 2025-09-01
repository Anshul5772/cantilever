import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import LocationPicker from '../../components/LocationPicker'
import api from '../../api/axios'
import toast from 'react-hot-toast'

const CreateActivity = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        location: null,
        dateTime: '',
        duration: 2,
        participantLimit: 5,
        requirements: '',
        cost: {
            amount: 0,
            currency: 'USD',
            description: ''
        },
        tags: ''
    })

    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const categories = [
        { value: 'dining', label: 'Dining' },
        { value: 'hiking', label: 'Hiking' },
        { value: 'sightseeing', label: 'Sightseeing' },
        { value: 'nightlife', label: 'Nightlife' },
        { value: 'sports', label: 'Sports' },
        { value: 'culture', label: 'Culture' },
        { value: 'shopping', label: 'Shopping' },
        { value: 'coworking', label: 'Co-working' },
        { value: 'other', label: 'Other' }
    ]

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!formData.location || !formData.location.lat || !formData.location.lng) {
            toast.error('Please select a valid location')
            return
        }

        if (new Date(formData.dateTime) <= new Date()) {
            toast.error('Activity date must be in the future')
            return
        }

        try {
            setLoading(true)

            const tags = formData.tags
                .split(',')
                .map(tag => tag.trim())
                .filter(tag => tag)

            const activityData = {
                ...formData,
                tags,
                cost: formData.cost.amount > 0 ? formData.cost : undefined
            }

            const { data } = await api.post('/activities', activityData)

            toast.success('Activity created successfully!')
            navigate(`/activities/${data.activity._id}`)
        } catch (error) {
            const message = error.response?.data?.message || 'Failed to create activity'
            toast.error(message)
        } finally {
            setLoading(false)
        }
    }

    const handleInputChange = (e) => {
        const { name, value, type } = e.target
        if (name.includes('.')) {
            const [parent, child] = name.split('.')
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: type === 'number' ? parseFloat(value) || 0 : value
                }
            }))
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === 'number' ? parseFloat(value) || 0 : value
            }))
        }
    }

    const handleLocationSelect = (location) => {
        setFormData(prev => ({
            ...prev,
            location
        }))
    }

    const getMinDateTime = () => {
        const now = new Date()
        now.setHours(now.getHours() + 1)
        return now.toISOString().slice(0, 16)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Create New Activity</h1>
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Info */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <label>Title *</label>
                        <input type="text" name="title" value={formData.title} onChange={handleInputChange} className="input" required />
                        <label>Description *</label>
                        <textarea name="description" value={formData.description} onChange={handleInputChange} className="input" required />
                        <label>Category *</label>
                        <select name="category" value={formData.category} onChange={handleInputChange} className="input" required>
                            <option value="">Select category</option>
                            {categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                        </select>
                        <label>Tags</label>
                        <input type="text" name="tags" value={formData.tags} onChange={handleInputChange} className="input" placeholder="tag1, tag2" />
                    </div>

                    {/* Location */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <label>Location *</label>
                        <LocationPicker onLocationSelect={handleLocationSelect} selectedLocation={formData.location} height="400px" />
                    </div>

                    {/* Date/Time */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <label>Date & Time *</label>
                        <input type="datetime-local" name="dateTime" value={formData.dateTime} onChange={handleInputChange} min={getMinDateTime()} className="input" required />
                        <label>Duration (hours)</label>
                        <input type="number" name="duration" value={formData.duration} onChange={handleInputChange} min="0.5" max="24" step="0.5" className="input" />
                    </div>

                    {/* Participants & Cost */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <label>Maximum Participants</label>
                        <input type="number" name="participantLimit" value={formData.participantLimit} onChange={handleInputChange} min="2" max="50" className="input" />
                        <label>Requirements</label>
                        <input type="text" name="requirements" value={formData.requirements} onChange={handleInputChange} className="input" placeholder="optional" />
                        <label>Cost Amount</label>
                        <input type="number" name="cost.amount" value={formData.cost.amount} onChange={handleInputChange} className="input" min="0" />
                        <label>Cost Currency</label>
                        <select name="cost.currency" value={formData.cost.currency} onChange={handleInputChange} className="input">
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                            <option value="GBP">GBP</option>
                            <option value="INR">INR</option>
                        </select>
                        <label>Cost Description</label>
                        <input type="text" name="cost.description" value={formData.cost.description} onChange={handleInputChange} className="input" />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Creating...' : 'Create Activity'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default CreateActivity
