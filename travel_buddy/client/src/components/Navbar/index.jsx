import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import {
    UserCircleIcon,
    MapPinIcon,
    PlusIcon,
    Bars3Icon,
    XMarkIcon,
    ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline'

const Navbar = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: MapPinIcon },
        { name: 'Create Activity', href: '/create-activity', icon: PlusIcon },
        { name: 'Profile', href: '/profile', icon: UserCircleIcon },
    ]

    const isActive = (path) => location.pathname === path

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/dashboard" className="flex-shrink-0 flex items-center">
                            <div className="bg-primary-600 text-white p-2 rounded-lg mr-3">
                                <MapPinIcon className="h-6 w-6" />
                            </div>
                            <span className="text-xl font-bold text-gray-900">Travel Buddy</span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-4">
                        {navigation.map((item) => {
                            const Icon = item.icon
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive(item.href)
                                            ? 'bg-primary-100 text-primary-700'
                                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                        }`}
                                >
                                    <Icon className="h-4 w-4 mr-2" />
                                    {item.name}
                                </Link>
                            )
                        })}

                        <div className="flex items-center ml-6 pl-6 border-l border-gray-200">
                            <div className="flex items-center space-x-3">
                                <img
                                    className="h-8 w-8 rounded-full object-cover"
                                    src={user?.profilePicURL || `https://ui-avatars.com/api/?name=${user?.username}&background=3b82f6&color=ffffff`}
                                    alt={user?.username}
                                />
                                <span className="text-sm font-medium text-gray-700">{user?.username}</span>
                                <button
                                    onClick={handleLogout}
                                    className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-50"
                                >
                                    <ArrowRightOnRectangleIcon className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gray-600 hover:text-gray-900 focus:outline-none p-2"
                        >
                            {isMobileMenuOpen ? (
                                <XMarkIcon className="h-6 w-6" />
                            ) : (
                                <Bars3Icon className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
                <div className="md:hidden border-t border-gray-200 bg-white">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navigation.map((item) => {
                            const Icon = item.icon
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors ${isActive(item.href)
                                            ? 'bg-primary-100 text-primary-700'
                                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                        }`}
                                >
                                    <Icon className="h-5 w-5 mr-3" />
                                    {item.name}
                                </Link>
                            )
                        })}
                    </div>

                    <div className="pt-4 pb-3 border-t border-gray-200">
                        <div className="flex items-center px-5">
                            <img
                                className="h-10 w-10 rounded-full object-cover"
                                src={user?.profilePicURL || `https://ui-avatars.com/api/?name=${user?.username}&background=3b82f6&color=ffffff`}
                                alt={user?.username}
                            />
                            <div className="ml-3">
                                <div className="text-base font-medium text-gray-800">{user?.username}</div>
                                <div className="text-sm text-gray-500">{user?.email}</div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="ml-auto text-gray-400 hover:text-gray-600 p-2"
                            >
                                <ArrowRightOnRectangleIcon className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar
