import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { BookmarkProvider } from './contexts/BookmarkContext';
import DocsLayout from './components/DocsLayout';
import TutorialList from './components/TutorialList';
import TutorialDetail from './components/TutorialDetail';

function App() {
  return (
    <ThemeProvider>
      <BookmarkProvider>
        <Router>
          <DocsLayout>
            <Routes>
              <Route path="/" element={<TutorialList />} />
              <Route path="/tutorial" element={<TutorialList />} />
              <Route path="/tutorial/:slug" element={<TutorialDetail />} />
            </Routes>
          </DocsLayout>
        </Router>
      </BookmarkProvider>
    </ThemeProvider>
  );
}

export default App;