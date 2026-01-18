'use client';

import { useRouter } from 'next/navigation';
import { Dropdown, DropdownMenu, DropdownItem } from './ui/Dropdown';

interface CourseCardProps {
    id: string;
    code: string;
    name: string;
    semester: string;
    year: string;
    colorClass: string;
}

export function CourseCard({ id, code, name, semester, year, colorClass }: CourseCardProps) {
    const router = useRouter();

    const handleCardClick = () => {
        router.push(`/student/courses/${id}`);
    };

    const handleMenuAction = (action: string) => {
        console.log(`Course ${id}: ${action}`);
        // TODO: Implement menu actions
    };

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            {/* Colorful header */}
            <div
                onClick={handleCardClick}
                className={`${colorClass} h-32 cursor-pointer relative overflow-hidden`}
            >
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 left-4 w-16 h-16 border-4 border-white rounded-full"></div>
                    <div className="absolute top-8 right-8 w-8 h-8 border-4 border-white rounded-full"></div>
                    <div className="absolute bottom-4 left-12 w-12 h-12 border-4 border-white rounded-full"></div>
                </div>
            </div>

            {/* Course info */}
            <div className="p-4">
                <div className="flex justify-between items-start">
                    <div className="flex-1 cursor-pointer" onClick={handleCardClick}>
                        <h3 className="text-sm font-bold text-gray-900 mb-1 line-clamp-2">
                            {code} {name}
                        </h3>
                        <p className="text-xs text-gray-600">
                            {semester} {year}
                        </p>
                    </div>

                    {/* Three-dot menu */}
                    <Dropdown
                        trigger={
                            <button className="p-1 hover:bg-gray-100 rounded-full">
                                <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                                </svg>
                            </button>
                        }
                        align="right"
                    >
                        <DropdownMenu>
                            <DropdownItem onClick={() => handleMenuAction('view')}>
                                View Course
                            </DropdownItem>
                            <DropdownItem onClick={() => handleMenuAction('unenroll')}>
                                Unenroll
                            </DropdownItem>
                            <DropdownItem onClick={() => handleMenuAction('hide')}>
                                Hide from List
                            </DropdownItem>
                        </DropdownMenu>
                    </Dropdown>
                </div>
            </div>
        </div>
    );
}
