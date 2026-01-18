'use client';

import { getGoogleDriveViewerUrl } from '@/lib/utils/googleDrive';

interface MaterialItemProps {
    title: string;
    type: 'pdf' | 'jpeg' | 'doc' | 'link';
    fileUrl?: string;
    googleDriveId?: string;
}

export function MaterialItem({ title, type, fileUrl, googleDriveId }: MaterialItemProps) {
    const handleClick = () => {
        let url = fileUrl;

        if (googleDriveId) {
            url = getGoogleDriveViewerUrl(googleDriveId);
        }

        if (url) {
            window.open(url, '_blank');
        }
    };

    const getIcon = () => {
        switch (type) {
            case 'pdf':
                return (
                    <svg className="w-6 h-6 text-cyan-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
                        <path d="M8.5 13.5c0 .8.7 1.5 1.5 1.5.4 0 .7-.1.9-.3.2-.2.3-.5.3-.9s-.1-.7-.3-.9c-.2-.2-.5-.3-.9-.3-.8 0-1.5.7-1.5 1.5zm5 0c0 .8.7 1.5 1.5 1.5.4 0 .7-.1.9-.3.2-.2.3-.5.3-.9s-.1-.7-.3-.9c-.2-.2-.5-.3-.9-.3-.8 0-1.5.7-1.5 1.5z" />
                    </svg>
                );
            case 'jpeg':
                return (
                    <svg className="w-6 h-6 text-cyan-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                    </svg>
                );
            case 'doc':
                return (
                    <svg className="w-6 h-6 text-cyan-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
                    </svg>
                );
            default:
                return (
                    <svg className="w-6 h-6 text-cyan-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z" />
                    </svg>
                );
        }
    };

    const getTypeLabel = () => {
        return type.toUpperCase();
    };

    return (
        <button
            onClick={handleClick}
            className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 border-b border-gray-100 transition-colors text-left group"
        >
            <div className="flex-shrink-0">
                {getIcon()}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 group-hover:text-cyan-600 transition-colors">
                    {title}
                </p>
            </div>
            <div className="flex-shrink-0">
                <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {getTypeLabel()}
                </span>
            </div>
        </button>
    );
}
