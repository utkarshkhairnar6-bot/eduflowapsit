'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import { InstitutionalHeader } from '@/components/layouts/InstitutionalHeader';
import { Navbar } from '@/components/layouts/Navbar';
import { Carousel } from '@/components/ui/Carousel';
import { AnnouncementPanel } from '@/components/AnnouncementPanel';
import { Announcement } from '@/types';

// College event carousel images
const carouselSlides = [
    {
        imageUrl: '/images/carousel-1.png',
        title: 'Excellence in Engineering Education',
        description: 'Award ceremony recognizing outstanding achievements',
    },
    {
        imageUrl: '/images/carousel-2.png',
        title: '23rd ISTE National Awards',
        description: 'Celebrating academic excellence and innovation',
    },
    {
        imageUrl: '/images/carousel-3.png',
        title: 'Convocation Ceremony',
        description: 'Honoring our graduating students - Batch 2020',
    },
    {
        imageUrl: '/images/carousel-4.png',
        title: 'EduSkills Connect 2023',
        description: 'Industry partnerships and skill development initiatives',
    },
];

// Mock announcements data (in production, this would come from Firestore)
const mockAnnouncements: Record<string, Announcement[]> = {
    latest: [],
    exam: [],
    office: [],
    scholarship: [],
};

export default function HomePage() {
    const router = useRouter();
    const { user, loading } = useAuth();
    const [announcements, setAnnouncements] = useState(mockAnnouncements);

    // Redirect authenticated users to their dashboards
    useEffect(() => {
        if (!loading && user) {
            if (user.role === 'teacher') {
                router.push('/teacher');
            } else if (user.role === 'student') {
                router.push('/student');
            } else if (user.role === 'department-admin') {
                router.push('/admin/department');
            } else if (user.role === 'college-admin') {
                router.push('/admin/college');
            }
        }
    }, [user, loading, router]);

    // Show loading state
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-teal-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    // Don't render if redirecting
    if (user) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Institutional Header */}
            <InstitutionalHeader />

            {/* Navigation Bar */}
            <Navbar />

            {/* Main Content */}
            <main>
                {/* Carousel Section */}
                <section className="mb-8">
                    <Carousel slides={carouselSlides} height="h-[400px] md:h-[500px]" />
                </section>

                {/* Announcement Panels Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        <AnnouncementPanel
                            type="latest"
                            announcements={announcements.latest}
                        />
                        <AnnouncementPanel
                            type="exam"
                            announcements={announcements.exam}
                        />
                        <AnnouncementPanel
                            type="office"
                            announcements={announcements.office}
                        />
                        <AnnouncementPanel
                            type="scholarship"
                            announcements={announcements.scholarship}
                        />
                    </div>

                    {/* Quick Links Section */}
                    <div className="bg-white rounded-lg shadow-md p-8 mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Links</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <button
                                onClick={() => router.push('/login')}
                                className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg hover:shadow-md transition-shadow"
                            >
                                <svg className="w-12 h-12 text-teal-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                                <span className="text-sm font-medium text-gray-900">Student Portal</span>
                            </button>

                            <button
                                onClick={() => router.push('/login')}
                                className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg hover:shadow-md transition-shadow"
                            >
                                <svg className="w-12 h-12 text-blue-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                                <span className="text-sm font-medium text-gray-900">Faculty Portal</span>
                            </button>

                            <button
                                onClick={() => router.push('/events')}
                                className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg hover:shadow-md transition-shadow"
                            >
                                <svg className="w-12 h-12 text-purple-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span className="text-sm font-medium text-gray-900">Events</span>
                            </button>

                            <button
                                onClick={() => router.push('/register')}
                                className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg hover:shadow-md transition-shadow"
                            >
                                <svg className="w-12 h-12 text-green-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                </svg>
                                <span className="text-sm font-medium text-gray-900">Register</span>
                            </button>
                        </div>
                    </div>

                    {/* About Section */}
                    <div className="bg-white rounded-lg shadow-md p-8 mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">About Our Institution</h2>
                        <p className="text-gray-600 mb-4">
                            PCT's A. P. Shah Institute of Technology is a premier engineering institution committed to excellence in education,
                            research, and innovation. We provide state-of-the-art facilities and a comprehensive learning environment to
                            nurture the next generation of engineers and technologists.
                        </p>
                        <p className="text-gray-600">
                            Our digital learning platform enables seamless interaction between students and faculty, providing access to
                            course materials, assignments, tests, and real-time announcements.
                        </p>
                    </div>

                    {/* Call to Action */}
                    <div className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-lg shadow-lg p-8 text-center text-white">
                        <h2 className="text-3xl font-bold mb-4">Get Started Today</h2>
                        <p className="text-xl mb-6 opacity-90">
                            Join our digital learning platform and access all your academic resources in one place
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => router.push('/register')}
                                className="px-8 py-3 bg-white text-teal-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
                            >
                                Create Account
                            </button>
                            <button
                                onClick={() => router.push('/login')}
                                className="px-8 py-3 bg-teal-700 text-white font-semibold rounded-lg hover:bg-teal-800 transition-colors border-2 border-white"
                            >
                                Sign In
                            </button>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-white mt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
                            <p className="text-gray-300 text-sm mb-2">
                                PCT's A. P. Shah Institute of Technology
                            </p>
                            <p className="text-gray-300 text-sm mb-2">
                                Email: info@pctinstitute.edu
                            </p>
                            <p className="text-gray-300 text-sm">
                                Phone: +91 (022) 1234-5678
                            </p>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
                            <ul className="space-y-2">
                                <li>
                                    <button onClick={() => router.push('/')} className="text-gray-300 hover:text-white text-sm">
                                        Home
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => router.push('/events')} className="text-gray-300 hover:text-white text-sm">
                                        Events
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => router.push('/login')} className="text-gray-300 hover:text-white text-sm">
                                        Login
                                    </button>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-4">Follow Us</h3>
                            <div className="flex gap-4">
                                <a href="#" className="text-gray-300 hover:text-white">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                </a>
                                <a href="#" className="text-gray-300 hover:text-white">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300 text-sm">
                        <p>&copy; 2024 PCT's A. P. Shah Institute of Technology. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
