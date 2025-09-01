import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    MapPinIcon,
    ChatBubbleLeftRightIcon,
    ShieldCheckIcon,
    StarIcon,
    ArrowRightIcon
} from '@heroicons/react/24/outline'

const Landing = () => {
    const [searchFilters, setSearchFilters] = useState({
        destination: '',
        travelDate: '',
        activityType: ''
    })

    // Why TravelBuddy Features
    const whyTravelBuddy = [
        {
            icon: MapPinIcon,
            title: 'Location-based Discovery',
            description: 'Find travelers near you using smart location matching with Google Maps integration.',
            image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop'
        },
        {
            icon: ChatBubbleLeftRightIcon,
            title: 'Group Chat & Planning',
            description: 'Plan activities together with built-in group chat, itineraries, polls, and real-time coordination.',
            image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop'
        },
        {
            icon: ShieldCheckIcon,
            title: 'Verified Travelers & Safety',
            description: 'Connect confidently through our verified profile system, reviews, and strong safety features.',
            image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop'
        }
    ]

    // Stats
    const stats = [
        { number: '3K+', label: 'Travelers Connected' },
        { number: '500+', label: 'Activities Created' },
        { number: '20+', label: 'Countries Connected' }
    ]

    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center">
                <div className="absolute inset-0">
                    <img
                        src="src/assets/hero.png"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/20"></div>
                </div>

                {/* Header */}
                <header className="absolute top-0 left-0 right-0 z-20">
                    <div className="max-w-7xl mx-auto px-4 flex justify-between items-center py-6">
                        <div className="flex items-center">
                            <div className="bg-blue-600 text-white p-2 rounded-lg mr-2">
                                <MapPinIcon className="h-6 w-6" />
                            </div>
                            <span className="text-2xl font-bold text-white">TravelBuddy</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link
                                to="/login"
                                className="text-white/90 hover:text-white font-medium"
                            >
                                Sign in
                            </Link>
                            <Link
                                to="/signup"
                                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Hero Content */}
                <div className="relative z-10 max-w-3xl text-center px-4">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                        Find Your <span className="text-blue-400">Travel Partner</span>
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-200 mb-8">
                        Connect with like-minded travelers who share your passion for adventure.
                        Create magical moments together.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/signup"
                            className="bg-blue-600 text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all hover:scale-105 shadow-lg inline-flex items-center justify-center"
                        >
                            Start Your Journey
                            <ArrowRightIcon className="ml-2 h-5 w-5" />
                        </Link>
                        <Link
                            to="#features"
                            className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-white/30 transition-all border border-white/30 inline-flex items-center justify-center"
                        >
                            Discover Magic
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why TravelBuddy */}
            {/* Why TravelBuddy */}
            <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Why Choose TravelBuddy?
                    </h2>
                    <p className="text-lg text-gray-600">
                        Everything you need for unforgettable group travel.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
                    {whyTravelBuddy.map((feature, index) => {
                        const Icon = feature.icon
                        return (
                            <div
                                key={index}
                                className="p-8 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition text-center"
                            >
                                <div className="mx-auto mb-6 flex items-center justify-center w-16 h-16 rounded-full bg-blue-100">
                                    <Icon className="h-8 w-8 text-blue-600" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        )
                    })}
                </div>
            </section>


            {/* Impact Section */}
            <section id="impact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Our Impact So Far
                    </h2>
                    <p className="text-lg text-gray-600">
                        TravelBuddy is already making group travel easier and more fun.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
                    {[
                        { stat: "10K+", label: "Happy Travelers" },
                        { stat: "500+", label: "Trips Organized" },
                        { stat: "1.2K+", label: "Meetups Hosted" },
                        { stat: "50+", label: "Countries Reached" },
                    ].map((item, idx) => (
                        <div
                            key={idx}
                            className="p-8 bg-white rounded-xl shadow-md border border-gray-100 text-center hover:shadow-lg transition"
                        >
                            <h3 className="text-4xl font-extrabold text-blue-600">{item.stat}</h3>
                            <p className="mt-2 text-gray-600">{item.label}</p>
                        </div>
                    ))}
                </div>
            </section>


            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center px-4">
                <h2 className="text-3xl sm:text-5xl font-bold mb-6">
                    Your Next Travel Partner is Waiting.
                </h2>
                <p className="text-lg sm:text-xl mb-8 opacity-90">
                    Join TravelBuddy today and start creating unforgettable memories.
                </p>
                <Link
                    to="/signup"
                    className="bg-white text-blue-600 px-10 py-4 rounded-xl text-lg font-bold hover:bg-gray-100 transition-colors inline-flex items-center"
                >
                    Join TravelBuddy Today
                    <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Link>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-10">
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 text-sm">
                        &copy; 2025 TravelBuddy. All rights reserved.
                    </p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
                        <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
                        <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Landing
