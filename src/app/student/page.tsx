'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { CourseCard } from '@/components/CourseCard';
import { Class } from '@/types';
import { getStudentClasses } from '@/lib/firebase/db';

const navItems = [
    {
        name: 'Home',
        href: '/',
        icon: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
    },
    {
        name: 'Dashboard',
        href: '/student/dashboard',
        icon: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    },
    {
        name: 'Courses',
        href: '/student',
        icon: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
    },
    {
        name: 'Events',
        href: '/events',
        icon: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
    },
];

// Course color scheme (matching reference image)
const courseColors = [
    'bg-gradient-to-br from-pink-400 to-pink-500',
    'bg-gradient-to-br from-gray-300 to-gray-400',
    'bg-gradient-to-br from-teal-400 to-teal-500',
    'bg-gradient-to-br from-blue-400 to-blue-500',
    'bg-gradient-to-br from-purple-400 to-purple-500',
    'bg-gradient-to-br from-cyan-400 to-cyan-500',
];

export default function StudentDashboard() {
    const router = useRouter();
    const { user, loading } = useAuth();
    const [classes, setClasses] = useState<Class[]>([]);
    const [loadingClasses, setLoadingClasses] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [view, setView] = useState<'card' | 'list'>('card');

    useEffect(() => {
        if (!loading && (!user || user.role !== 'student')) {
            router.push('/login');
        }
    }, [user, loading, router]);

    useEffect(() => {
        const fetchClasses = async () => {
            if (user) {
                try {
                    const studentClasses = await getStudentClasses(user.id);
                    setClasses(studentClasses);
                } catch (error) {
                    console.error('Error fetching classes:', error);
                } finally {
                    setLoadingClasses(false);
                }
            }
        };

        fetchClasses();
    }, [user]);

    if (loading || !user) {
        return null;
    }

    // Filter and sort classes
    const filteredClasses = classes
        .filter(cls =>
            cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            cls.code?.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .sort((a, b) => {
            if (sortBy === 'name') {
                return a.name.localeCompare(b.name);
            }
            return 0;
        });

    return (
        <DashboardLayout navItems={navItems} title="Course Overview">
            <div className="space-y-6">
                {/* Course Overview Header */}
                <div className="bg-teal-600 text-white px-6 py-4 rounded-lg flex items-center gap-3">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <h1 className="text-xl font-bold">Course overview</h1>
                </div>

                {/* Filters and Search */}
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                    <div className="flex flex-wrap gap-3 flex-1">
                        {/* All filter */}
                        <button className="px-4 py-2 bg-gray-700 text-white rounded-md text-sm font-medium hover:bg-gray-800 transition-colors">
                            All
                            <svg className="inline-block w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M7 10l5 5 5-5z" />
                            </svg>
                        </button>

                        {/* Search */}
                        <input
                            type="text"
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />

                        {/* Sort by course name */}
                        <button
                            onClick={() => setSortBy('name')}
                            className="px-4 py-2 bg-gray-700 text-white rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
                        >
                            Sort by course name
                            <svg className="inline-block w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M7 10l5 5 5-5z" />
                            </svg>
                        </button>

                        {/* Card/List view toggle */}
                        <button
                            onClick={() => setView('card')}
                            className="px-4 py-2 bg-gray-700 text-white rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
                        >
                            Card
                            <svg className="inline-block w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M7 10l5 5 5-5z" />
                            </svg>
                        </button>
                    </div>

                    {/* Standard view toggle */}
                    <button className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                        <span>Standard view</span>
                    </button>
                </div>

                {/* Course Grid */}
                {loadingClasses ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading courses...</p>
                    </div>
                ) : filteredClasses.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-lg shadow">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No courses found</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            {searchQuery ? 'Try a different search term' : 'Get started by enrolling in a course'}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredClasses.map((cls, index) => (
                            <CourseCard
                                key={cls.id}
                                id={cls.id}
                                code={cls.code || 'COURSE'}
                                name={cls.name}
                                semester={cls.semester || 'SEM-I'}
                                year={cls.year || 'DIV-D'}
                                colorClass={courseColors[index % courseColors.length]}
                            />
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
