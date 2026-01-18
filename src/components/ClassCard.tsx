import React from 'react';
import { Card } from './ui/Card';
import { Class } from '@/types';

interface ClassCardProps {
    classData: Class;
    onClick?: () => void;
    showJoinCode?: boolean;
}

export const ClassCard: React.FC<ClassCardProps> = ({
    classData,
    onClick,
    showJoinCode = false,
}) => {
    return (
        <Card hover onClick={onClick} className="cursor-pointer">
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                        {classData.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {classData.description}
                    </p>
                </div>
                <div className="ml-4 w-12 h-12 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                </div>
            </div>

            <div className="flex items-center justify-between text-sm mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    <span>{classData.studentIds.length} students</span>
                </div>

                {showJoinCode && (
                    <div className="flex items-center gap-2">
                        <span className="text-gray-500 dark:text-gray-400">Code:</span>
                        <span className="font-mono font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 px-2 py-1 rounded">
                            {classData.joinCode}
                        </span>
                    </div>
                )}
            </div>

            {!showJoinCode && (
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-500">
                    <span>Teacher: {classData.teacherName}</span>
                </div>
            )}
        </Card>
    );
};
