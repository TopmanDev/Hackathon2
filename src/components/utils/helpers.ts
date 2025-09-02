export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

export const formatTime = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const getMoodColor = (mood: string): string => {
  const colors: Record<string, string> = {
    happy: '#10B981', // Green
    sad: '#3B82F6', // Blue
    calm: '#8B5CF6', // Purple
    excited: '#F59E0B', // Yellow
    angry: '#EF4444', // Red
    anxious: '#F97316', // Orange
  };
  return colors[mood.toLowerCase()] || '#6B7280';
};

export const getMoodEmoji = (mood: string): string => {
  const emojis: Record<string, string> = {
    happy: '😊',
    sad: '😢',
    calm: '😌',
    excited: '🤩',
    angry: '😠',
    anxious: '😰',
  };
  return emojis[mood.toLowerCase()] || '😐';
};