export interface Tutorial {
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

export const tutorials: Tutorial[] = [
  {
    id: '1',
    title: 'Modern React Hooks: A Complete Guide',
    slug: 'modern-react-hooks-guide',
    category: 'React',
    difficulty: 'Intermediate',
    author: {
      name: 'Sarah Chen',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=64'
    },
    readingTime: '12 min read',
    description: 'Master React Hooks with practical examples and advanced patterns. Learn useState, useEffect, useContext, and custom hooks.',
    publishedDate: '2024-01-15',
    isNew: true,
    tags: ['React', 'JavaScript', 'Hooks', 'Frontend'],
    content: `# Modern React Hooks: A Complete Guide

React Hooks revolutionized how we write React components. This comprehensive guide will take you through everything you need to know.

## Table of Contents
- [Introduction to Hooks](#introduction)
- [useState Hook](#usestate)
- [useEffect Hook](#useeffect)
- [Custom Hooks](#custom-hooks)
- [Best Practices](#best-practices)

## Introduction to Hooks {#introduction}

Hooks are functions that let you "hook into" React state and lifecycle features from functional components.

\`\`\`jsx
import React, { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## useState Hook {#usestate}

The useState hook allows you to add state to functional components.

\`\`\`jsx
const [state, setState] = useState(initialState);
\`\`\`

## useEffect Hook {#useeffect}

useEffect lets you perform side effects in functional components.

\`\`\`jsx
useEffect(() => {
  // Side effect logic
  return () => {
    // Cleanup logic
  };
}, [dependencies]);
\`\`\`

## Custom Hooks {#custom-hooks}

Custom hooks let you extract component logic into reusable functions.

\`\`\`jsx
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  
  return { count, increment, decrement };
}
\`\`\`

## Best Practices {#best-practices}

1. Always use the dependency array in useEffect
2. Extract complex logic into custom hooks
3. Keep hooks at the top level of your components
4. Use multiple useState calls for unrelated state

Happy coding!`,
    relatedTutorials: ['2', '3']
  },
  {
    id: '2',
    title: 'CSS Grid Mastery: Layout Like a Pro',
    slug: 'css-grid-mastery',
    category: 'CSS',
    difficulty: 'Intermediate',
    author: {
      name: 'Alex Rodriguez',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=64'
    },
    readingTime: '15 min read',
    description: 'Learn CSS Grid from basics to advanced techniques. Create responsive layouts with ease using modern CSS Grid properties.',
    publishedDate: '2024-01-12',
    isTrending: true,
    tags: ['CSS', 'Layout', 'Grid', 'Responsive'],
    content: `# CSS Grid Mastery: Layout Like a Pro

CSS Grid is a powerful layout system that allows you to create complex, responsive layouts with ease.

## Introduction

CSS Grid Layout is a two-dimensional layout system for the web. It lets you lay content out in rows and columns.

\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 20px;
}
\`\`\`

## Basic Grid Properties

- \`display: grid\`
- \`grid-template-columns\`
- \`grid-template-rows\`
- \`grid-gap\`

## Advanced Techniques

Learn about named grid lines, grid areas, and responsive grids.`,
    relatedTutorials: ['1', '4']
  },
  {
    id: '3',
    title: 'JavaScript ES2024: New Features Overview',
    slug: 'javascript-es2024-features',
    category: 'JavaScript',
    difficulty: 'Advanced',
    author: {
      name: 'Emma Thompson',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=64'
    },
    readingTime: '8 min read',
    description: 'Explore the latest JavaScript features in ES2024. Stay up-to-date with the newest additions to the language.',
    publishedDate: '2024-01-10',
    isNew: true,
    tags: ['JavaScript', 'ES2024', 'Features'],
    content: `# JavaScript ES2024: New Features Overview

Discover the exciting new features coming in ES2024 and how they can improve your JavaScript development.

## New Array Methods

\`\`\`javascript
// Array.prototype.toReversed()
const original = [1, 2, 3, 4];
const reversed = original.toReversed(); // [4, 3, 2, 1]
console.log(original); // [1, 2, 3, 4] - unchanged
\`\`\`

## Temporal API

A modern replacement for the Date object.

\`\`\`javascript
const now = Temporal.Now.plainDateTimeISO();
console.log(now.toString()); // 2024-01-15T10:30:00
\`\`\``,
    relatedTutorials: ['1', '2']
  },
  {
    id: '4',
    title: 'Building AI-Powered Web Apps',
    slug: 'ai-powered-web-apps',
    category: 'AI',
    difficulty: 'Advanced',
    author: {
      name: 'David Kumar',
      avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=64'
    },
    readingTime: '20 min read',
    description: 'Learn how to integrate AI models into your web applications. Cover popular APIs and implementation strategies.',
    publishedDate: '2024-01-08',
    isTrending: true,
    tags: ['AI', 'Machine Learning', 'API', 'Integration'],
    content: `# Building AI-Powered Web Apps

Integrate artificial intelligence into your web applications with practical examples and best practices.

## Getting Started with AI APIs

Learn how to use popular AI services like OpenAI, Google AI, and Hugging Face.

\`\`\`javascript
async function callOpenAI(prompt) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${API_KEY}\`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }]
    })
  });
  
  return await response.json();
}
\`\`\``,
    relatedTutorials: ['3', '5']
  },
  {
    id: '5',
    title: 'HTML5 Semantic Elements Guide',
    slug: 'html5-semantic-elements',
    category: 'HTML',
    difficulty: 'Beginner',
    author: {
      name: 'Lisa Park',
      avatar: 'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?auto=compress&cs=tinysrgb&w=64'
    },
    readingTime: '6 min read',
    description: 'Master HTML5 semantic elements for better accessibility and SEO. Learn when and how to use each semantic tag.',
    publishedDate: '2024-01-05',
    tags: ['HTML', 'Semantic', 'Accessibility', 'SEO'],
    content: `# HTML5 Semantic Elements Guide

Learn about HTML5 semantic elements and how they improve your web pages' structure and accessibility.

## What are Semantic Elements?

Semantic elements clearly describe their meaning in a human- and machine-readable way.

\`\`\`html
<article>
  <header>
    <h1>Article Title</h1>
    <time datetime="2024-01-05">January 5, 2024</time>
  </header>
  <section>
    <p>Article content...</p>
  </section>
  <footer>
    <p>Author information</p>
  </footer>
</article>
\`\`\`

## Common Semantic Elements

- \`<header>\` - Header of a page or section
- \`<nav>\` - Navigation links
- \`<main>\` - Main content
- \`<article>\` - Self-contained content
- \`<section>\` - Thematic grouping of content
- \`<aside>\` - Sidebar content
- \`<footer>\` - Footer information`,
    relatedTutorials: ['2', '6']
  },
  {
    id: '6',
    title: 'Full-Stack Web Development Roadmap',
    slug: 'fullstack-roadmap-2024',
    category: 'Web Development',
    difficulty: 'Beginner',
    author: {
      name: 'Michael Johnson',
      avatar: 'https://images.pexels.com/photos/1270076/pexels-photo-1270076.jpeg?auto=compress&cs=tinysrgb&w=64'
    },
    readingTime: '10 min read',
    description: 'A comprehensive roadmap for becoming a full-stack web developer in 2024. Includes technologies, resources, and timeline.',
    publishedDate: '2024-01-03',
    tags: ['Web Development', 'Roadmap', 'Career', 'Learning'],
    content: `# Full-Stack Web Development Roadmap 2024

Your complete guide to becoming a full-stack web developer in 2024.

## Frontend Development Path

### HTML & CSS (2-3 months)
- HTML5 semantic elements
- CSS3 and Flexbox/Grid
- Responsive design
- CSS frameworks (Tailwind CSS)

### JavaScript (3-4 months)
- ES6+ features
- DOM manipulation
- Async programming
- Modern JavaScript frameworks (React, Vue, Angular)

## Backend Development Path

### Server-Side Languages (2-3 months)
Choose one:
- Node.js with Express
- Python with Django/Flask
- PHP with Laravel
- Java with Spring Boot

### Databases (2 months)
- SQL databases (PostgreSQL, MySQL)
- NoSQL databases (MongoDB)
- Database design principles

## DevOps & Deployment (1-2 months)
- Version control (Git)
- Cloud platforms (AWS, Vercel, Netlify)
- Containerization (Docker)
- CI/CD pipelines`,
    relatedTutorials: ['1', '5']
  }
];

export const categories = [
  'All',
  'React',
  'JavaScript',
  'CSS',
  'HTML',
  'AI',
  'Web Development'
];

export const getTutorialBySlug = (slug: string): Tutorial | undefined => {
  return tutorials.find(tutorial => tutorial.slug === slug);
};

export const getRelatedTutorials = (tutorialIds: string[]): Tutorial[] => {
  return tutorials.filter(tutorial => tutorialIds.includes(tutorial.id));
};