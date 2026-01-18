'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { registerUser, signInWithGoogle, completeGoogleSignUp, getUserData } from '@/lib/firebase/auth';
import { UserRole } from '@/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { validateEmail, validatePassword } from '@/lib/utils/validation';

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        role: 'student' as UserRole,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [generalError, setGeneralError] = useState('');

    // For Google sign-in role selection
    const [showRoleModal, setShowRoleModal] = useState(false);
    const [googleUser, setGoogleUser] = useState<any>(null);
    const [selectedRole, setSelectedRole] = useState<UserRole>('student');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        const passwordValidation = validatePassword(formData.password);
        if (!passwordValidation.isValid) {
            newErrors.password = passwordValidation.message;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setGeneralError('');

        if (!validate()) {
            return;
        }

        setLoading(true);

        try {
            await registerUser(formData.email, formData.password, formData.name, formData.role);

            // Redirect based on role
            if (formData.role === 'teacher') {
                router.push('/teacher');
            } else {
                router.push('/student');
            }
        } catch (error: any) {
            setGeneralError(error.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setGeneralError('');
        setGoogleLoading(true);

        try {
            const { user, isNewUser } = await signInWithGoogle();

            if (isNewUser) {
                // New user - show role selection modal
                setGoogleUser(user);
                setShowRoleModal(true);
                setGoogleLoading(false);
            } else {
                // Existing user - get their data and redirect
                const userData = await getUserData(user.uid);
                if (userData) {
                    if (userData.role === 'teacher') {
                        router.push('/teacher');
                    } else {
                        router.push('/student');
                    }
                }
            }
        } catch (error: any) {
            setGeneralError(error.message || 'Google sign-in failed');
            setGoogleLoading(false);
        }
    };

    const handleRoleSelection = async () => {
        if (!googleUser) return;

        setLoading(true);
        try {
            await completeGoogleSignUp(
                googleUser.uid,
                googleUser.displayName || googleUser.email?.split('@')[0] || 'User',
                googleUser.email || '',
                selectedRole
            );

            setShowRoleModal(false);

            // Redirect based on role
            if (selectedRole === 'teacher') {
                router.push('/teacher');
            } else {
                router.push('/student');
            }
        } catch (error: any) {
            setGeneralError(error.message || 'Failed to complete sign-up');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 p-4">
            <Card className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        Create Account
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Join EduFlow to start learning or teaching
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Full Name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        error={errors.name}
                        placeholder="John Doe"
                        required
                    />

                    <Input
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        error={errors.email}
                        placeholder="john@example.com"
                        required
                    />

                    <Input
                        label="Password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        error={errors.password}
                        placeholder="••••••••"
                        required
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            I am a
                        </label>
                        <div className="flex gap-4">
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="radio"
                                    name="role"
                                    value="student"
                                    checked={formData.role === 'student'}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                                />
                                <span className="ml-2 text-gray-700 dark:text-gray-300">Student</span>
                            </label>

                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="radio"
                                    name="role"
                                    value="teacher"
                                    checked={formData.role === 'teacher'}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                                />
                                <span className="ml-2 text-gray-700 dark:text-gray-300">Teacher</span>
                            </label>
                        </div>
                    </div>

                    {generalError && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-sm text-red-600">{generalError}</p>
                        </div>
                    )}

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full"
                        isLoading={loading}
                    >
                        Create Account
                    </Button>
                </form>

                <div className="mt-6">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">Or continue with</span>
                        </div>
                    </div>

                    <Button
                        type="button"
                        variant="ghost"
                        className="w-full mt-4"
                        onClick={handleGoogleSignIn}
                        isLoading={googleLoading}
                    >
                        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                            <path
                                fill="currentColor"
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            />
                            <path
                                fill="currentColor"
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            />
                            <path
                                fill="currentColor"
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                            />
                            <path
                                fill="currentColor"
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            />
                        </svg>
                        Sign up with Google
                    </Button>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Already have an account?{' '}
                        <Link href="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                            Sign in
                        </Link>
                    </p>
                </div>
            </Card>

            {/* Role Selection Modal for Google Sign-in */}
            <Modal isOpen={showRoleModal} onClose={() => setShowRoleModal(false)} title="Select Your Role">
                <div className="space-y-4">
                    <p className="text-gray-600 dark:text-gray-400">
                        Please select your role to complete the sign-up process:
                    </p>

                    <div className="space-y-3">
                        <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            style={{ borderColor: selectedRole === 'student' ? '#0ea5e9' : '#e5e7eb' }}>
                            <input
                                type="radio"
                                name="role"
                                value="student"
                                checked={selectedRole === 'student'}
                                onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                                className="w-4 h-4 text-primary-600"
                            />
                            <div className="ml-3">
                                <span className="font-medium text-gray-900 dark:text-white">Student</span>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Join classes and access learning materials</p>
                            </div>
                        </label>

                        <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            style={{ borderColor: selectedRole === 'teacher' ? '#0ea5e9' : '#e5e7eb' }}>
                            <input
                                type="radio"
                                name="role"
                                value="teacher"
                                checked={selectedRole === 'teacher'}
                                onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                                className="w-4 h-4 text-primary-600"
                            />
                            <div className="ml-3">
                                <span className="font-medium text-gray-900 dark:text-white">Teacher</span>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Create classes and manage students</p>
                            </div>
                        </label>
                    </div>

                    <Button
                        variant="primary"
                        className="w-full"
                        onClick={handleRoleSelection}
                        isLoading={loading}
                    >
                        Continue
                    </Button>
                </div>
            </Modal>
        </div>
    );
}
