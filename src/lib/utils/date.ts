import { format, formatDistanceToNow, isPast, isFuture } from 'date-fns';
import { Timestamp } from 'firebase/firestore';

export const formatDate = (date: Date | Timestamp): string => {
    const jsDate = date instanceof Timestamp ? date.toDate() : date;
    return format(jsDate, 'MMM dd, yyyy');
};

export const formatDateTime = (date: Date | Timestamp): string => {
    const jsDate = date instanceof Timestamp ? date.toDate() : date;
    return format(jsDate, 'MMM dd, yyyy hh:mm a');
};

export const formatRelativeTime = (date: Date | Timestamp): string => {
    const jsDate = date instanceof Timestamp ? date.toDate() : date;
    return formatDistanceToNow(jsDate, { addSuffix: true });
};

export const isDeadlinePassed = (deadline: Date | Timestamp): boolean => {
    const jsDate = deadline instanceof Timestamp ? deadline.toDate() : deadline;
    return isPast(jsDate);
};

export const isDeadlineUpcoming = (deadline: Date | Timestamp): boolean => {
    const jsDate = deadline instanceof Timestamp ? deadline.toDate() : deadline;
    return isFuture(jsDate);
};

export const formatDuration = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};
