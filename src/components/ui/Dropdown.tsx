'use client';

import { useState, useRef, useEffect, ReactNode } from 'react';

interface DropdownProps {
    trigger: ReactNode;
    children: ReactNode;
    align?: 'left' | 'right';
    className?: string;
}

export function Dropdown({ trigger, children, align = 'right', className = '' }: DropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const alignmentClass = align === 'left' ? 'left-0' : 'right-0';

    return (
        <div className="relative" ref={dropdownRef}>
            <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
                {trigger}
            </div>

            {isOpen && (
                <div
                    className={`absolute ${alignmentClass} mt-2 z-50 ${className}`}
                >
                    {children}
                </div>
            )}
        </div>
    );
}

interface DropdownMenuProps {
    children: ReactNode;
    className?: string;
}

export function DropdownMenu({ children, className = '' }: DropdownMenuProps) {
    return (
        <div className={`bg-white rounded-lg shadow-lg border border-gray-200 py-2 min-w-[200px] ${className}`}>
            {children}
        </div>
    );
}

interface DropdownItemProps {
    children: ReactNode;
    onClick?: () => void;
    icon?: ReactNode;
    className?: string;
}

export function DropdownItem({ children, onClick, icon, className = '' }: DropdownItemProps) {
    return (
        <button
            onClick={onClick}
            className={`w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-3 text-gray-700 transition-colors ${className}`}
        >
            {icon && <span className="w-5 h-5 flex-shrink-0">{icon}</span>}
            <span className="text-sm font-medium">{children}</span>
        </button>
    );
}

interface DropdownDividerProps {
    className?: string;
}

export function DropdownDivider({ className = '' }: DropdownDividerProps) {
    return <hr className={`my-2 border-gray-200 ${className}`} />;
}
