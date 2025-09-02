import React, { useState } from 'react';
import { useJournal } from '../../contexts/JournalContext';
import { analyzeSentiment } from '../../services/sentimentService';
import { Send, Loader2 } from 'lucide-react';

interface JournalEntryFormProps {
  onSubmit?: () => void;
}

const JournalEntryForm: React.FC<JournalEntryFormProps> = ({ onSubmit }) => {
  const { addEntry } = useJournal();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setIsAnalyzing(true);

    try {
      const moodAnalysis = await analyzeSentiment(content);
      
      addEntry({
        title: title.trim(),
        content: content.trim(),
        mood: moodAnalysis,
      });

      setTitle('');
      setContent('');
      onSubmit?.();
    } catch (error) {
      console.error('Error analyzing sentiment:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          How are you feeling today?
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your entry a title..."
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          required
        />
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
          Write about your day
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your thoughts, feelings, and experiences..."
          rows={6}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          AI will analyze your emotions to help track your mood patterns
        </p>
      </div>

      <button
        type="submit"
        disabled={!title.trim() || !content.trim() || isAnalyzing}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-xl font-medium hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
      >
        {isAnalyzing ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            <span>Analyzing emotions...</span>
          </>
        ) : (
          <>
            <Send size={18} />
            <span>Save Entry</span>
          </>
        )}
      </button>
    </form>
  );
};

export default JournalEntryForm;