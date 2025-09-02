import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { JournalEntry, JournalContextType } from '../types';
import { useAuth } from './AuthContext';
import { generateId } from '../utils/helpers';

const JournalContext = createContext<JournalContextType | undefined>(undefined);

export const useJournal = () => {
  const context = useContext(JournalContext);
  if (!context) {
    throw new Error('useJournal must be used within a JournalProvider');
  }
  return context;
};

interface JournalProviderProps {
  children: ReactNode;
}

export const JournalProvider: React.FC<JournalProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [entries, setEntries] = useState<JournalEntry[]>([]);

  useEffect(() => {
    if (user) {
      const savedEntries = localStorage.getItem(`mood_journal_entries_${user.id}`);
      if (savedEntries) {
        const parsedEntries = JSON.parse(savedEntries).map((entry: any) => ({
          ...entry,
          createdAt: new Date(entry.createdAt),
          updatedAt: new Date(entry.updatedAt),
        }));
        setEntries(parsedEntries);
      }
    } else {
      setEntries([]);
    }
  }, [user]);

  const saveEntries = (newEntries: JournalEntry[]) => {
    if (user) {
      localStorage.setItem(`mood_journal_entries_${user.id}`, JSON.stringify(newEntries));
    }
  };

  const addEntry = (entryData: Omit<JournalEntry, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return;

    const newEntry: JournalEntry = {
      ...entryData,
      id: generateId(),
      userId: user.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const newEntries = [newEntry, ...entries];
    setEntries(newEntries);
    saveEntries(newEntries);
  };

  const updateEntry = (id: string, updates: Partial<JournalEntry>) => {
    const newEntries = entries.map(entry =>
      entry.id === id
        ? { ...entry, ...updates, updatedAt: new Date() }
        : entry
    );
    setEntries(newEntries);
    saveEntries(newEntries);
  };

  const deleteEntry = (id: string) => {
    const newEntries = entries.filter(entry => entry.id !== id);
    setEntries(newEntries);
    saveEntries(newEntries);
  };

  const getEntry = (id: string): JournalEntry | undefined => {
    return entries.find(entry => entry.id === id);
  };

  const value: JournalContextType = {
    entries,
    addEntry,
    updateEntry,
    deleteEntry,
    getEntry,
  };

  return <JournalContext.Provider value={value}>{children}</JournalContext.Provider>;
};