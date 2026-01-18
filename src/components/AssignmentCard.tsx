import React from 'react';
import { Card } from './ui/Card';
import { Assignment } from '@/types';
import { formatDate, isDeadlinePassed } from '@/lib/utils/date';
import cl from 'clsx';

interface AssignmentCardProps {
    assignment: Assignment;
    onSubmit?: () => void;
    onView?: () => void;
    isSubmitted?: boolean;
    buttonLabel?: string;
}

export const AssignmentCard: React.FC<AssignmentCardProps> = ({
    assignment,
    onSubmit,
    onView,
    isSubmitted = false,
    buttonLabel,
}) => {
    const deadlinePassed = isDeadlinePassed(assignment.deadline);

    return (
        <Card hover>
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                        {assignment.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {assignment.description}
                    </p>
                </div>
                <div
                    className={cl(
                        'ml-4 w-12 h-12 rounded-lg flex items-center justify-center',
                        deadlinePassed
                            ? 'bg-gradient-to-br from-red-400 to-red-500'
                            : 'bg-gradient-to-br from-green-400 to-green-500'
                    )}
                >
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>Due: {formatDate(assignment.deadline)}</span>
                    </div>
                    {deadlinePassed && (
                        <span className="text-xs text-red-600 font-medium">Deadline passed</span>
                    )}
                    {isSubmitted && (
                        <span className="text-xs text-green-600 font-medium">Submitted</span>
                    )}
                </div>

                {(onSubmit || onView) && (
                    <button
                        onClick={onSubmit || onView}
                        className={cl(
                            'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                            isSubmitted
                                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                : 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white hover:shadow-lg'
                        )}
                    >
                        {buttonLabel || (isSubmitted ? 'View Submission' : 'Submit')}
                    </button>
                )}
            </div>
        </Card>
    );
};
