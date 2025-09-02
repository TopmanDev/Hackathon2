import React, { useState } from 'react';
import { useJournal } from '../../contexts/JournalContext';
import { useAuth } from '../../contexts/AuthContext';
import MoodChart from './MoodChart';
import JournalEntryCard from '../Journal/JournalEntryCard';
import JournalEntryForm from '../Journal/JournalEntryForm';
import { 
  PlusCircle, 
  BookOpen, 
  TrendingUp, 
  LogOut, 
  User,
  Calendar
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { entries, deleteEntry } = useJournal();
  const [activeTab, setActiveTab] = useState<'entries' | 'analytics' | 'write'>('entries');

  const stats = {
    totalEntries: entries.length,
    thisWeek: entries.filter(entry => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return entry.createdAt >= weekAgo;
    }).length,
    avgMood: entries.length > 0 
      ? Math.round(entries.reduce((sum, entry) => sum + entry.mood.overall, 0) / entries.length)
      : 0,
  };

  const recentEntries = entries.slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg w-8 h-8 flex items-center justify-center">
                <BookOpen className="text-white" size={18} />
              </div>
              <h1 className="text-xl font-bold text-gray-800">Mood Journal</h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User size={16} className="text-gray-500" />
                <span className="text-sm text-gray-700">{user?.name}</span>
                {user?.isGuest && (
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    Guest
                  </span>
                )}
              </div>
              <button
                onClick={logout}
                className="text-gray-500 hover:text-red-600 transition-colors"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 rounded-lg p-3">
                <BookOpen className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Entries</p>
                <p className="text-2xl font-bold text-gray-800">{stats.totalEntries}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 rounded-lg p-3">
                <Calendar className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">This Week</p>
                <p className="text-2xl font-bold text-gray-800">{stats.thisWeek}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-purple-100 rounded-lg p-3">
                <TrendingUp className="text-purple-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Avg. Mood</p>
                <p className="text-2xl font-bold text-gray-800">{stats.avgMood}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex bg-white rounded-xl shadow-sm border border-gray-100 p-1">
            <button
              onClick={() => setActiveTab('entries')}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
                activeTab === 'entries'
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <BookOpen size={16} />
              <span>Journal Entries</span>
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
                activeTab === 'analytics'
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <TrendingUp size={16} />
              <span>Analytics</span>
            </button>
            <button
              onClick={() => setActiveTab('write')}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
                activeTab === 'write'
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <PlusCircle size={16} />
              <span>New Entry</span>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'entries' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Your Journal Entries</h2>
              <button
                onClick={() => setActiveTab('write')}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all flex items-center space-x-2"
              >
                <PlusCircle size={18} />
                <span>New Entry</span>
              </button>
            </div>

            {entries.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen size={48} className="text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">No entries yet</h3>
                <p className="text-gray-500 mb-6">Start journaling to track your mood patterns</p>
                <button
                  onClick={() => setActiveTab('write')}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
                >
                  Write Your First Entry
                </button>
              </div>
            ) : (
              <div className="grid gap-6">
                {recentEntries.map(entry => (
                  <JournalEntryCard
                    key={entry.id}
                    entry={entry}
                    onDelete={deleteEntry}
                  />
                ))}
                {entries.length > 5 && (
                  <div className="text-center py-4">
                    <p className="text-gray-500">
                      Showing 5 of {entries.length} entries
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'analytics' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Mood Analytics</h2>
            <MoodChart entries={entries} />
          </div>
        )}

        {activeTab === 'write' && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">New Journal Entry</h2>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <JournalEntryForm onSubmit={() => setActiveTab('entries')} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;