'use client';

import { Announcement, AnnouncementType } from '@/types';
import { formatDistanceToNow } from 'date-fns';

interface AnnouncementPanelProps {
    type: AnnouncementType;
    announcements: Announcement[];
    maxItems?: number;
}

const typeConfig = {
    latest: {
        title: 'Latest Announcements',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
            </svg>
        ),
        bgColor: 'bg-gradient-to-br from-teal-500 to-teal-600',
    },
    exam: {
        title: 'Exam Notifications',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        bgColor: 'bg-gradient-to-br from-teal-600 to-teal-700',
    },
    office: {
        title: 'Office Notifications',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
        bgColor: 'bg-gradient-to-br from-teal-700 to-teal-800',
    },
    scholarship: {
        title: 'Scholarship Section',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        bgColor: 'bg-gradient-to-br from-teal-800 to-teal-900',
    },
};

export function AnnouncementPanel({ type, announcements, maxItems = 5 }: AnnouncementPanelProps) {
    const config = typeConfig[type];
    const displayAnnouncements = announcements.slice(0, maxItems);

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col">
            {/* Header */}
            <div className={`${config.bgColor} text-white p-4 flex items-center gap-3`}>
                {config.icon}
                <h2 className="text-xl font-bold">{config.title}</h2>
            </div>

            {/* Announcements List */}
            <div className="flex-1 overflow-y-auto">
                {displayAnnouncements.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">
                        No announcements at the moment
                    </div>
                ) : (
                    <ul className="divide-y divide-gray-200">
                        {displayAnnouncements.map((announcement) => (
                            <li
                                key={announcement.id}
                                className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                                            {announcement.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                                            {announcement.content}
                                        </p>
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            {formatDistanceToNow(announcement.createdAt.toDate(), { addSuffix: true })}
                                        </div>
                                    </div>
                                    {announcement.priority === 'urgent' && (
                                        <span className="flex-shrink-0 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                            Urgent
                                        </span>
                                    )}
                                    {announcement.priority === 'high' && (
                                        <span className="flex-shrink-0 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                                            High
                                        </span>
                                    )}
                                </div>
                                {announcement.link && (
                                    <a
                                        href={announcement.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-sm text-teal-600 hover:text-teal-700 mt-2"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        Read more
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* View All Link */}
            {announcements.length > maxItems && (
                <div className="border-t border-gray-200 p-3 text-center">
                    <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                        View all {announcements.length} announcements →
                    </button>
                </div>
            )}
        </div>
    );
}
