import React from 'react';
import clsx from 'clsx';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'glass';
    hover?: boolean;
    onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
    children,
    className,
    variant = 'default',
    hover = false,
    onClick,
}) => {
    const baseStyles = 'rounded-xl p-6 transition-all duration-300';

    const variantStyles = {
        default: 'bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700',
        glass: 'glass backdrop-blur-lg',
    };

    const hoverStyles = hover ? 'hover:shadow-2xl hover:scale-[1.02] cursor-pointer' : '';

    return (
        <div
            className={clsx(baseStyles, variantStyles[variant], hoverStyles, className)}
            onClick={onClick}
        >
            {children}
        </div>
    );
};
