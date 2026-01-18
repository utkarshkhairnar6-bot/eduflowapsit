'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { MaterialItem } from '@/components/MaterialItem';
import { Class } from '@/types';
import { getClass } from '@/lib/firebase/db';

// Sample materials data (in production, fetch from Firestore)
const sampleMaterials = [
    {
        id: '1',
        title: '17.Engg Materials Lab Manual 2024-25 (1)',
        type: 'pdf' as const,
        googleDriveId: '1hY8bZ3nXpLQ1234567890', // Replace with actual IDs
    },
    {
        id: '2',
        title: '15.List of Experiments',
        type: 'pdf' as const,
        googleDriveId: '1hY8bZ3nXpLQ1234567891',
    },
    {
        id: '3',
        title: '34.End Semester Exam paper-may 25',
        type: 'pdf' as const,
        googleDriveId: '1hY8bZ3nXpLQ1234567892',
    },
    {
        id: '4',
        title: '1.Institute vision',
        type: 'pdf' as const,
        googleDriveId: '1hY8bZ3nXpLQ1234567893',
    },
    {
        id: '5',
        title: '7.Course Objectives',
        type: 'pdf' as const,
        googleDriveId: '1hY8bZ3nXpLQ1234567894',
    },
    {
        id: '6',
        title: 'Personel TT -Vijiitha',
        type: 'jpeg' as const,
        googleDriveId: '1hY8bZ3nXpLQ1234567895',
    },
];

const navItems = [
    {
        name: 'Home',
        href: '/student',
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
        href: '/student/events',
        icon: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
    },
    {
        name: 'This course',
        href: '#',
        icon: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>,
    },
];

export default function CourseDetailPage() {
    const router = useRouter();
    const params = useParams();
    const { user, loading } = useAuth();
    const [course, setCourse] = useState<Class | null>(null);
    const [loadingCourse, setLoadingCourse] = useState(true);
    const [activeTab, setActiveTab] = useState('course');
    const [generalExpanded, setGeneralExpanded] = useState(true);

    const courseId = params.id as string;

    useEffect(() => {
        if (!loading && (!user || user.role !== 'student')) {
            router.push('/login');
        }
    }, [user, loading, router]);

    useEffect(() => {
        const fetchCourse = async () => {
            if (courseId) {
                try {
                    const courseData = await getClass(courseId);
                    setCourse(courseData);
                } catch (error) {
                    console.error('Error fetching course:', error);
                } finally {
                    setLoadingCourse(false);
                }
            }
        };

        fetchCourse();
    }, [courseId]);

    if (loading || !user || loadingCourse) {
        return null;
    }

    if (!course) {
        return (
            <DashboardLayout navItems={navItems} title="Course Not Found">
                <div className="text-center py-12">
                    <p className="text-gray-600">Course not found</p>
                </div>
            </DashboardLayout>
        );
    }

    const tabs = [
        { id: 'course', label: 'Course' },
        { id: 'participants', label: 'Participants' },
        { id: 'grades', label: 'Grades' },
        { id: 'competencies', label: 'Competencies' },
    ];

    return (
        <DashboardLayout navItems={navItems} title={course.name}>
            <div className="space-y-6">
                {/* Tabs Navigation */}
                <div className="bg-white border-b border-gray-200">
                    <div className="flex gap-8 px-6">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Course Content */}
                {activeTab === 'course' && (
                    <div className="bg-white rounded-lg shadow">
                        {/* General Section */}
                        <div className="border-b border-gray-200">
                            <button
                                onClick={() => setGeneralExpanded(!generalExpanded)}
                                className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <svg
                                        className={`w-5 h-5 text-gray-600 transition-transform ${generalExpanded ? 'transform rotate-180' : ''
                                            }`}
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M7 10l5 5 5-5z" />
                                    </svg>
                                    <h2 className="text-lg font-semibold text-gray-900">General</h2>
                                </div>
                                <button className="text-sm text-blue-600 hover:underline">
                                    Collapse all
                                </button>
                            </button>

                            {generalExpanded && (
                                <div className="pb-4">
                                    {/* Announcements */}
                                    <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
                                        <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                            <circle cx="12" cy="12" r="3" fill="white" />
                                        </svg>
                                        <span className="text-sm font-medium text-gray-900">Announcements</span>
                                    </div>

                                    {/* Materials List */}
                                    <div className="divide-y divide-gray-100">
                                        {sampleMaterials.map((material) => (
                                            <MaterialItem
                                                key={material.id}
                                                title={material.title}
                                                type={material.type}
                                                googleDriveId={material.googleDriveId}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Other tabs content */}
                {activeTab === 'participants' && (
                    <div className="bg-white rounded-lg shadow p-6">
                        <p className="text-gray-600">Participants list will be displayed here.</p>
                    </div>
                )}

                {activeTab === 'grades' && (
                    <div className="bg-white rounded-lg shadow p-6">
                        <p className="text-gray-600">Grades will be displayed here.</p>
                    </div>
                )}

                {activeTab === 'competencies' && (
                    <div className="bg-white rounded-lg shadow p-6">
                        <p className="text-gray-600">Competencies will be displayed here.</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
