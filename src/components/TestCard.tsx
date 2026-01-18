import React from 'react';
import { Card } from './ui/Card';
import { Test } from '@/types';
import { formatDate } from '@/lib/utils/date';

interface TestCardProps {
    test: Test;
    onAttempt?: () => void;
    onView?: () => void;
    isAttempted?: boolean;
    score?: number;
}

export const TestCard: React.FC<TestCardProps> = ({
    test,
    onAttempt,
    onView,
    isAttempted = false,
    score,
}) => {
    return (
        <Card hover>
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                        {test.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {test.description}
                    </p>
                </div>
                <div className="ml-4 w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="text-center">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Questions</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">{test.questions.length}</p>
                </div>
                <div className="text-center">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Duration</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">{test.duration}m</p>
                </div>
                <div className="text-center">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Marks</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">{test.totalMarks}</p>
                </div>
            </div>

            {isAttempted && score !== undefined && (
                <div className="mt-3 p-3 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
                    <p className="text-sm font-medium text-green-800 dark:text-green-300">
                        Score: {score} / {test.totalMarks} ({((score / test.totalMarks) * 100).toFixed(1)}%)
                    </p>
                </div>
            )}

            <div className="mt-4">
                {(onAttempt || onView) && (
                    <button
                        onClick={onAttempt || onView}
                        className="w-full px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:shadow-lg"
                    >
                        {isAttempted ? 'View Results' : 'Attempt Test'}
                    </button>
                )}
            </div>
        </Card>
    );
};
