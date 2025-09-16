import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface Tutorial {
  id: string;
  title: string;
  slug: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  author: {
    name: string;
    avatar: string;
  };
  readingTime: string;
  description: string;
  publishedDate: string;
  isNew?: boolean;
  isTrending?: boolean;
  tags: string[];
  content: string;
  relatedTutorials: string[];
}

interface BookmarkContextType {
  bookmarks: Tutorial[];
  addBookmark: (tutorial: Tutorial) => void;
  removeBookmark: (tutorialId: string) => void;
  isBookmarked: (tutorialId: string) => boolean;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export const useBookmarks = () => {
  const context = useContext(BookmarkContext);
  if (context === undefined) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
};

interface BookmarkProviderProps {
  children: ReactNode;
}

export const BookmarkProvider: React.FC<BookmarkProviderProps> = ({ children }) => {
  const [bookmarks, setBookmarks] = useState<Tutorial[]>(() => {
    const saved = localStorage.getItem('bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addBookmark = (tutorial: Tutorial) => {
    setBookmarks(prev => {
      if (prev.some(b => b.id === tutorial.id)) return prev;
      return [...prev, tutorial];
    });
  };

  const removeBookmark = (tutorialId: string) => {
    setBookmarks(prev => prev.filter(b => b.id !== tutorialId));
  };

  const isBookmarked = (tutorialId: string) => {
    return bookmarks.some(b => b.id === tutorialId);
  };

  return (
    <BookmarkContext.Provider value={{ bookmarks, addBookmark, removeBookmark, isBookmarked }}>
      {children}
    </BookmarkContext.Provider>
  );
};