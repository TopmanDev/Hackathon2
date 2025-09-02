import React from 'react';
import { JournalEntry } from '../../types';
import { formatDate, formatTime, getMoodColor, getMoodEmoji } from '../../utils/helpers';
import { Edit3, Trash2, Calendar, Clock } from 'lucide-react';

interface JournalEntryCardProps {
  entry: JournalEntry;
  onEdit?: (entry: JournalEntry) => void;
  onDelete?: (id: string) => void;
}

const JournalEntryCard: React.FC<JournalEntryCardProps> = ({ entry, onEdit, onDelete }) => {
  const moodColor = getMoodColor(entry.mood.dominant);
  const moodEmoji = getMoodEmoji(entry.mood.dominant);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200">
      <div 
        className="h-1 w-full"
        style={{ backgroundColor: moodColor }}
      />
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{entry.title}</h3>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Calendar size={14} />
                <span>{formatDate(entry.createdAt)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock size={14} />
                <span>{formatTime(entry.createdAt)}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {onEdit && (
              <button
                onClick={() => onEdit(entry)}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
              >
                <Edit3 size={16} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(entry.id)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        </div>

        <p className="text-gray-700 mb-4 line-clamp-3">{entry.content}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">{moodEmoji}</span>
            <div>
              <p className="text-sm font-medium text-gray-800 capitalize">
                {entry.mood.dominant}
              </p>
              <p className="text-xs text-gray-500">
                Overall: {entry.mood.overall}%
              </p>
            </div>
          </div>

          <div className="flex space-x-2">
            {Object.entries(entry.mood.scores).map(([emotion, score]) => (
              <div key={emotion} className="text-center">
                <div className="text-xs text-gray-500 capitalize">{emotion}</div>
                <div 
                  className="text-xs font-medium"
                  style={{ color: getMoodColor(emotion) }}
                >
                  {score}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalEntryCard;