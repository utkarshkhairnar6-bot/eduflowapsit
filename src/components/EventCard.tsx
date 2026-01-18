'use client';

import { Event } from '@/types';
import { format } from 'date-fns';

interface EventCardProps {
    event: Event;
    onRSVP?: (eventId: string) => void;
    hasRSVPd?: boolean;
}

const categoryColors = {
    academic: 'bg-blue-100 text-blue-800',
    cultural: 'bg-purple-100 text-purple-800',
    sports: 'bg-green-100 text-green-800',
    technical: 'bg-orange-100 text-orange-800',
    other: 'bg-gray-100 text-gray-800',
};

export function EventCard({ event, onRSVP, hasRSVPd = false }: EventCardProps) {
    const categoryColor = categoryColors[event.category];

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            {/* Event Image */}
            {event.imageUrl && (
                <div className="relative h-48 bg-gray-200">
                    <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColor}`}>
                            {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                        </span>
                    </div>
                </div>
            )}

            {/* Event Details */}
            <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {event.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {event.description}
                </p>

                {/* Event Info */}
                <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                        <svg className="w-5 h-5 text-teal-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>
                            {format(event.startDate.toDate(), 'MMM dd, yyyy • h:mm a')}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-700">
                        <svg className="w-5 h-5 text-teal-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="line-clamp-1">{event.location}</span>
                    </div>

                    {event.maxAttendees && (
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                            <svg className="w-5 h-5 text-teal-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span>
                                {event.attendeeIds.length} / {event.maxAttendees} attendees
                            </span>
                        </div>
                    )}
                </div>

                {/* RSVP Button */}
                {onRSVP && event.status === 'upcoming' && (
                    <button
                        onClick={() => onRSVP(event.id)}
                        disabled={hasRSVPd || (event.maxAttendees !== undefined && event.attendeeIds.length >= event.maxAttendees)}
                        className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${hasRSVPd
                                ? 'bg-green-100 text-green-800 cursor-default'
                                : event.maxAttendees !== undefined && event.attendeeIds.length >= event.maxAttendees
                                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                                    : 'bg-teal-600 text-white hover:bg-teal-700'
                            }`}
                    >
                        {hasRSVPd ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                RSVP'd
                            </span>
                        ) : event.maxAttendees !== undefined && event.attendeeIds.length >= event.maxAttendees ? (
                            'Event Full'
                        ) : (
                            'RSVP Now'
                        )}
                    </button>
                )}

                {/* Event Status Badge */}
                {event.status !== 'upcoming' && (
                    <div className="text-center py-2">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${event.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                                event.status === 'completed' ? 'bg-gray-100 text-gray-800' :
                                    'bg-red-100 text-red-800'
                            }`}>
                            {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}
