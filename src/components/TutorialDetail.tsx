import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { 
  ArrowLeft, 
  Clock, 
  User, 
  Calendar, 
  Share2, 
  Twitter, 
  Linkedin, 
  BookmarkPlus,
  BookmarkCheck,
  Hash,
  Edit,
  GitBranch,
  Eye,
  ThumbsUp,
  MessageCircle,
  Tag,
  ChevronRight,
  FileText,
  Download,
  ExternalLink
} from 'lucide-react';
import { getTutorialBySlug, getRelatedTutorials } from '../data/tutorials';
import { useBookmarks } from '../contexts/BookmarkContext';
import TutorialCard from './TutorialCard';

const TutorialDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [activeSection, setActiveSection] = useState<string>('');
  const [readingProgress, setReadingProgress] = useState(0);
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();
  
  const tutorial = slug ? getTutorialBySlug(slug) : undefined;
  const relatedTutorials = tutorial ? getRelatedTutorials(tutorial.relatedTutorials) : [];
  
  useEffect(() => {
    if (tutorial) {
      localStorage.setItem('lastReadTutorial', tutorial.slug);
      document.title = `${tutorial.title} - CodeHarborHub`;
    }
    
    return () => {
      document.title = 'CodeHarborHub - Tutorials';
    };
  }, [tutorial]);

  useEffect(() => {
    const handleScroll = () => {
      // Reading progress
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setReadingProgress(Math.min(100, Math.max(0, progress)));

      // Active section
      const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      let current = '';
      
      headings.forEach((heading) => {
        const rect = heading.getBoundingClientRect();
        if (rect.top <= 100) {
          current = heading.id;
        }
      });
      
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!tutorial) {
    return <Navigate to="/tutorial" replace />;
  }

  const bookmarked = isBookmarked(tutorial.id);

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(tutorial.id);
    } else {
      addBookmark(tutorial);
    }
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = `Check out this tutorial: ${tutorial.title}`;
    
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        break;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-800';
      case 'Intermediate':
        return 'text-yellow-700 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800';
      case 'Advanced':
        return 'text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/30 border-red-200 dark:border-red-800';
      default:
        return 'text-gray-700 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
    }
  };

  // Extract headings for table of contents
  const headings = tutorial.content.match(/^#{1,6}\s+.+$/gm) || [];
  const tableOfContents = headings.map((heading) => {
    const level = heading.match(/^#+/)?.[0].length || 1;
    const text = heading.replace(/^#+\s+/, '').replace(/\s*\{#[\w-]+\}$/, '');
    const id = heading.match(/\{#([\w-]+)\}$/)?.[1] || text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return { level, text, id };
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 dark:bg-gray-800 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-600 to-purple-600"
          style={{ width: `${readingProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link
              to="/tutorial"
              className="text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              Tutorials
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-primary-600 dark:text-primary-400 font-medium">
              {tutorial.category}
            </span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-gray-900 dark:text-white truncate">
              {tutorial.title}
            </span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Table of Contents - Desktop Sidebar */}
          {tableOfContents.length > 0 && (
            <div className="hidden lg:block lg:w-80 flex-shrink-0">
              <div className="sticky top-24">
                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-primary-600 dark:text-primary-400" />
                    Table of Contents
                  </h3>
                  <nav className="space-y-1">
                    {tableOfContents.map((heading, index) => (
                      <a
                        key={index}
                        href={`#${heading.id}`}
                        className={`block text-sm py-2 px-3 rounded-lg transition-all duration-200 ${
                          activeSection === heading.id
                            ? 'text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-900/30 font-medium border-l-2 border-primary-600'
                            : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                        }`}
                        style={{ paddingLeft: `${12 + (heading.level - 1) * 16}px` }}
                      >
                        {heading.text}
                      </a>
                    ))}
                  </nav>
                </div>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Article Header */}
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-8 shadow-sm"
            >
              {/* Back Button */}
              <Link
                to="/tutorial"
                className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300 mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Tutorials</span>
              </Link>

              {/* Meta Info */}
              <div className="flex items-center space-x-3 mb-6">
                <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium rounded-full">
                  {tutorial.category}
                </span>
                <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getDifficultyColor(tutorial.difficulty)}`}>
                  {tutorial.difficulty}
                </span>
                {tutorial.isNew && (
                  <span className="px-2 py-1 text-xs font-bold text-white bg-green-500 rounded-full">
                    NEW
                  </span>
                )}
                {tutorial.isTrending && (
                  <span className="px-2 py-1 text-xs font-bold text-white bg-orange-500 rounded-full">
                    TRENDING
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                {tutorial.title}
              </h1>

              {/* Description */}
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                {tutorial.description}
              </p>

              {/* Author & Meta */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-3">
                    <img
                      src={tutorial.author.avatar}
                      alt={tutorial.author.name}
                      className="w-12 h-12 rounded-full border-2 border-gray-200 dark:border-gray-700"
                    />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {tutorial.author.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Author
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(tutorial.publishedDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{tutorial.readingTime}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={handleBookmark}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    {bookmarked ? <BookmarkCheck className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
                    <span>{bookmarked ? 'Saved' : 'Save'}</span>
                  </button>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleShare('twitter')}
                      className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      aria-label="Share on Twitter"
                    >
                      <Twitter className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleShare('linkedin')}
                      className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      aria-label="Share on LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleShare('copy')}
                      className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      aria-label="Copy link"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                {tutorial.tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                  >
                    <Tag className="w-3 h-3" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </motion.header>

            {/* Article Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 lg:p-12 shadow-sm"
            >
              <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:scroll-mt-24 prose-primary">
                <ReactMarkdown
                  components={{
                    code({ node, inline, className, children, ...props }: any) {
                      const match = /language-(\w+)/.exec(className || '');
                      return !inline && match ? (
                        <div className="relative">
                          <div className="flex items-center justify-between bg-gray-800 text-gray-200 px-4 py-2 text-sm rounded-t-lg">
                            <span className="font-medium">{match[1]}</span>
                            <button
                              onClick={() => navigator.clipboard.writeText(String(children))}
                              className="text-gray-400 hover:text-white transition-colors"
                            >
                              Copy
                            </button>
                          </div>
                          <SyntaxHighlighter
                            style={tomorrow}
                            language={match[1]}
                            PreTag="div"
                            className="!mt-0 !rounded-t-none"
                            {...props}
                          >
                            {String(children).replace(/\n$/, '')}
                          </SyntaxHighlighter>
                        </div>
                      ) : (
                        <code className={`${className} bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm`} {...props}>
                          {children}
                        </code>
                      );
                    },
                    h1: ({ children, ...props }) => (
                      <h1 id={String(children).toLowerCase().replace(/[^a-z0-9]+/g, '-')} {...props}>
                        {children}
                      </h1>
                    ),
                    h2: ({ children, ...props }) => (
                      <h2 id={String(children).toLowerCase().replace(/[^a-z0-9]+/g, '-')} {...props}>
                        {children}
                      </h2>
                    ),
                    h3: ({ children, ...props }) => (
                      <h3 id={String(children).toLowerCase().replace(/[^a-z0-9]+/g, '-')} {...props}>
                        {children}
                      </h3>
                    ),
                  }}
                >
                  {tutorial.content}
                </ReactMarkdown>
              </div>
            </motion.article>

            {/* Article Footer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mt-8 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    <ThumbsUp className="w-5 h-5" />
                    <span>Helpful</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span>Discuss</span>
                  </button>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>1.2k views</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <GitBranch className="w-4 h-4" />
                    <span>Last updated: {new Date(tutorial.publishedDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Tutorials */}
        {relatedTutorials.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Related Tutorials
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Continue your learning journey with these related topics
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {relatedTutorials.map((relatedTutorial, index) => (
                <TutorialCard
                  key={relatedTutorial.id}
                  tutorial={relatedTutorial}
                  index={index}
                />
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
};

export default TutorialDetail;