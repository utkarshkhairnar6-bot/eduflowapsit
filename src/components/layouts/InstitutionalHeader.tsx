'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

interface InstitutionalHeaderProps {
    collegeName?: string;
    logoUrl?: string;
}

export function InstitutionalHeader({
    collegeName = "PCT's A. P. Shah Institute of Technology",
    logoUrl
}: InstitutionalHeaderProps) {
    const { user } = useAuth();
    const router = useRouter();

    return (
        <div className="bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between py-3 md:py-4 min-h-[80px] md:min-h-[100px]">
                    {/* College Branding */}
                    <div className="flex items-center gap-3 md:gap-4">
                        {/* College Logo */}
                        <div className="h-12 w-12 md:h-16 md:w-16 flex-shrink-0">
                            <img
                                src={logoUrl || "/images/college-logo.png"}
                                alt="College Logo"
                                className="h-full w-full object-contain"
                            />
                        </div>

                        {/* College Name and Address */}
                        <div className="flex-1 min-w-0">
                            <h1 className="text-sm md:text-lg lg:text-xl font-bold leading-tight">
                                Parshvanath Charitable Trust's A. P. Shah Institute of Technology
                            </h1>
                            <p className="text-xs md:text-sm opacity-90 leading-tight mt-0.5 hidden sm:block">
                                (Religious Jain Minority Institute, Affiliated to University of Mumbai, Approved by AICTE Delhi & DTE)
                            </p>
                            <p className="text-xs opacity-90 leading-tight mt-0.5 hidden lg:block">
                                Survey no 12, 13, Opp. Hypercity Mall, Kasarvadavali, Ghodbunder Road, Thane (W) 400 615, Maharashtra. Mob: 7738305400
                            </p>
                        </div>
                    </div>

                    {/* User Section */}
                    <div className="flex items-center gap-3 md:gap-4">
                        {user ? (
                            <div className="flex items-center gap-3">
                                {/* User Info */}
                                <div className="hidden md:block text-right">
                                    <p className="text-sm font-medium">{user.name}</p>
                                    <p className="text-xs opacity-90 capitalize">{user.role.replace('-', ' ')}</p>
                                </div>

                                {/* User Avatar */}
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                    <span className="text-lg font-bold">
                                        {user.name.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => router.push('/login')}
                                    className="px-4 py-2 text-sm font-medium text-white hover:bg-white/10 rounded-lg transition-colors"
                                >
                                    Login
                                </button>
                                <button
                                    onClick={() => router.push('/register')}
                                    className="px-4 py-2 text-sm font-medium bg-white text-teal-700 rounded-lg hover:bg-gray-100 transition-colors hidden sm:block"
                                >
                                    Register
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
