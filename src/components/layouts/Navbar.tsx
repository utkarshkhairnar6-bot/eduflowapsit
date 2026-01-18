'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { UserProfileMenu } from './UserProfileMenu';

export function Navbar() {
    const router = useRouter();
    const pathname = usePathname();
    const { user } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            router.push('/');
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    // Navigation items - always show all buttons like in institutional design
    const getDashboardPath = () => {
        if (!user) return '/login';
        if (user.role === 'teacher') return '/teacher';
        if (user.role === 'student') return '/student';
        if (user.role === 'department-admin') return '/admin/department';
        if (user.role === 'college-admin') return '/admin/college';
        return '/login';
    };

    const getCoursesPath = () => {
        if (!user) return '/login';
        return user.role === 'teacher' ? '/teacher/classes' : '/student';
    };

    const navItems = [
        { label: 'Home', path: '/' },
        { label: 'Dashboard', path: getDashboardPath() },
        { label: 'Courses', path: getCoursesPath() },
        { label: 'Events', path: '/events' },
    ];

    const isActive = (path: string) => {
        if (path === '/') return pathname === '/';
        return pathname.startsWith(path);
    };

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-14">
                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navItems.map((item) => (
                            <button
                                key={item.label}
                                onClick={() => router.push(item.path)}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${isActive(item.path)
                                    ? 'bg-teal-50 text-teal-700'
                                    : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {/* Right Side Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        {user && (
                            <UserProfileMenu />
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-3 space-y-1 border-t border-gray-200">
                        {navItems.map((item) => (
                            <button
                                key={item.label}
                                onClick={() => {
                                    router.push(item.path);
                                    setIsMobileMenuOpen(false);
                                }}
                                className={`w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors ${isActive(item.path)
                                    ? 'bg-teal-50 text-teal-700'
                                    : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                        {user && (
                            <button
                                onClick={() => {
                                    handleSignOut();
                                    setIsMobileMenuOpen(false);
                                }}
                                className="w-full text-left px-4 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                Sign Out
                            </button>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}
