export interface User {
  id: string;
  email?: string;
  name: string;
  isGuest: boolean;
  createdAt: Date;
}

export interface JournalEntry {
  id: string;
  userId: string;
  title: string;
  content: string;
  mood: {
    dominant: string;
    scores: Record<string, number>;
    overall: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface MoodAnalysis {
  dominant: string;
  scores: Record<string, number>;
  overall: number;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  loginAsGuest: (name: string) => void;
  logout: () => void;
  isLoading: boolean;
}

export interface JournalContextType {
  entries: JournalEntry[];
  addEntry: (entry: Omit<JournalEntry, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => void;
  updateEntry: (id: string, updates: Partial<JournalEntry>) => void;
  deleteEntry: (id: string) => void;
  getEntry: (id: string) => JournalEntry | undefined;
}