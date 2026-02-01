import { formatDistanceToNow, format } from 'date-fns';

export const formatTimestamp = (timestamp: string): string => {
  try {
    const date = new Date(timestamp);
    return formatDistanceToNow(date, { addSuffix: true });
  } catch {
    return 'Just now';
  }
};

export const formatFullDate = (timestamp: string): string => {
  try {
    const date = new Date(timestamp);
    return format(date, 'PPpp');
  } catch {
    return timestamp;
  }
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};
