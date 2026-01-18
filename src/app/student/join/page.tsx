'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { getClassByJoinCode, joinClass } from '@/lib/firebase/db';
import { validateJoinCode } from '@/lib/utils/joinCode';

const navItems = [
    {
        name: 'Dashboard',
        href: '/student',
        icon: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
    },
    {
        name: 'My Classes',
        href: '/student/classes',
        icon: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
    },
    {
        name: 'Join Class',
        href: '/student/join',
        icon: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>,
    },
];

export default function JoinClassPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [joinCode, setJoinCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess(false);

        const code = joinCode.toUpperCase().trim();

        if (!validateJoinCode(code)) {
            setError('Invalid join code format. Code must be 6 characters (letters and numbers)');
            return;
        }

        if (!user) {
            setError('You must be logged in');
            return;
        }

        setLoading(true);

        try {
            const classData = await getClassByJoinCode(code);

            if (!classData) {
                setError('Class not found. Please check the join code and try again');
                return;
            }

            if (classData.studentIds.includes(user.id)) {
                setError('You are already enrolled in this class');
                router.push(`/student/classes/${classData.id}`);
                return;
            }

            await joinClass(classData.id, user.id);
            setSuccess(true);

            setTimeout(() => {
                router.push(`/student/classes/${classData.id}`);
            }, 1500);
        } catch (error: any) {
            setError(error.message || 'Failed to join class');
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout navItems={navItems} title="Join a Class">
            <div className="max-w-2xl mx-auto">
                <Card>
                    <div className="text-center mb-8">
                        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mb-4">
                            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                            Join a Class
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Enter the join code provided by your teacher
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <Input
                                label="Join Code"
                                type="text"
                                value={joinCode}
                                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                                placeholder="ABC123"
                                maxLength={6}
                                className="text-center text-2xl font-mono tracking-widest"
                                required
                            />
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                The join code is 6 characters long (letters and numbers)
                            </p>
                        </div>

                        {error && (
                            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                                <div className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-red-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <p className="text-sm text-red-600">{error}</p>
                                </div>
                            </div>
                        )}

                        {success && (
                            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                                <div className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <p className="text-sm text-green-600">Successfully joined the class! Redirecting...</p>
                                </div>
                            </div>
                        )}

                        <div className="flex gap-4">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => router.push('/student')}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="primary"
                                isLoading={loading}
                                className="flex-1"
                            >
                                Join Class
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </DashboardLayout>
    );
}
