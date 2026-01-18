'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Dropdown, DropdownMenu, DropdownItem, DropdownDivider } from '../ui/Dropdown';

export function UserProfileMenu() {
    const router = useRouter();
    const { user, logout } = useAuth();

    if (!user) return null;

    const initials = user.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    const handleLogout = async () => {
        await logout();
        router.push('/login');
    };

    return (
        <Dropdown
            trigger={
                <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                    {/* Notification indicator */}
                    <div className="relative">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
                        </svg>
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                            20
                        </span>
                    </div>

                    {/* Message icon */}
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                    </svg>

                    {/* User name and avatar */}
                    <div className="flex items-center gap-2 ml-2">
                        <span className="text-white font-semibold text-sm hidden md:block">
                            {user.name.toUpperCase()}
                        </span>
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-teal-700 font-bold border-2 border-white">
                            {initials}
                        </div>
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 10l5 5 5-5z" />
                        </svg>
                    </div>
                </div>
            }
            align="right"
        >
            <DropdownMenu className="w-64">
                {/* Main menu items with icons */}
                <DropdownItem
                    onClick={() => router.push('/student')}
                    icon={
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
                        </svg>
                    }
                >
                    Dashboard
                </DropdownItem>

                <DropdownItem
                    onClick={() => router.push('/student/profile')}
                    icon={
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                    }
                >
                    View profile
                </DropdownItem>

                <DropdownItem
                    onClick={() => router.push('/student/profile/edit')}
                    icon={
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" />
                        </svg>
                    }
                >
                    Edit profile
                </DropdownItem>

                <DropdownItem
                    onClick={() => router.push('/student/files')}
                    icon={
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-1 12H5V8h14v10z" />
                        </svg>
                    }
                >
                    Private files
                </DropdownItem>

                <DropdownItem
                    onClick={() => router.push('/student/grades')}
                    icon={
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3h5v5h-5V6zm-6 0h5v5H6V6zm6 12H7v-5h5v5zm6 0h-5v-5h5v5z" />
                        </svg>
                    }
                >
                    Grades
                </DropdownItem>

                <DropdownItem
                    onClick={() => alert('Badges feature coming soon!')}
                    icon={
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                    }
                >
                    Badges
                </DropdownItem>

                <DropdownItem
                    onClick={() => router.push('/student/preferences')}
                    icon={
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
                        </svg>
                    }
                >
                    Preferences
                </DropdownItem>

                <DropdownDivider />

                {/* Plugin section */}
                <div className="px-4 py-2 text-xs text-gray-500 font-semibold">
                    [[pluginname]]
                </div>

                <DropdownDivider />

                {/* Text-only menu items */}
                <div className="px-4 py-1.5">
                    <button
                        onClick={() => router.push('/student/profile')}
                        className="text-sm text-blue-700 hover:underline font-medium"
                    >
                        Profile
                    </button>
                </div>
                <div className="px-4 py-1.5">
                    <button
                        onClick={() => router.push('/student/grades')}
                        className="text-sm text-blue-700 hover:underline font-medium"
                    >
                        Grades
                    </button>
                </div>
                <div className="px-4 py-1.5">
                    <button
                        onClick={() => router.push('/student/calendar')}
                        className="text-sm text-blue-700 hover:underline font-medium"
                    >
                        Calendar
                    </button>
                </div>
                <div className="px-4 py-1.5">
                    <button
                        onClick={() => router.push('/student/files')}
                        className="text-sm text-blue-700 hover:underline font-medium"
                    >
                        Private files
                    </button>
                </div>
                <div className="px-4 py-1.5">
                    <button
                        onClick={() => router.push('/student/reports')}
                        className="text-sm text-blue-700 hover:underline font-medium"
                    >
                        Reports
                    </button>
                </div>

                <DropdownDivider />

                {/* Logout */}
                <DropdownItem
                    onClick={handleLogout}
                    icon={
                        <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
                        </svg>
                    }
                    className="text-red-600 hover:bg-red-50"
                >
                    Log out
                </DropdownItem>
            </DropdownMenu>
        </Dropdown>
    );
}
