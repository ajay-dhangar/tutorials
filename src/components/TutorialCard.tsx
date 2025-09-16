import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Clock,
  BookOpen, 
  Bookmark, 
  BookmarkCheck,
  TrendingUp,
  Calendar,
  ArrowRight,
  Tag
} from 'lucide-react';
import { Tutorial } from '../data/tutorials';
import { useBookmarks } from '../contexts/BookmarkContext';

interface TutorialCardProps {
  tutorial: Tutorial;
  index: number;
  viewMode?: 'grid' | 'list';
}

const TutorialCard: React.FC<TutorialCardProps> = ({ tutorial, index, viewMode = 'grid' }) => {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();
  const bookmarked = isBookmarked(tutorial.id);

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

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (bookmarked) {
      removeBookmark(tutorial.id);
    } else {
      addBookmark(tutorial);
    }
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ 
          duration: 0.5, 
          delay: index * 0.05,
          ease: [0.22, 1, 0.36, 1]
        }}
        className="group"
      >
        <Link to={`/tutorial/${tutorial.slug}`} className="block">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 hover:border-primary-300 dark:hover:border-primary-600">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                {/* Header */}
                <div className="flex items-center space-x-3 mb-3">
                  <span className="px-3 py-1 text-xs font-semibold bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full">
                    {tutorial.category}
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getDifficultyColor(tutorial.difficulty)}`}>
                    {tutorial.difficulty}
                  </span>
                  {tutorial.isNew && (
                    <span className="px-2 py-1 text-xs font-bold text-white bg-green-500 rounded-full">
                      NEW
                    </span>
                  )}
                  {tutorial.isTrending && (
                    <span className="px-2 py-1 text-xs font-bold text-white bg-orange-500 rounded-full flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      TRENDING
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {tutorial.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                  {tutorial.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-2">
                    <img
                      src={tutorial.author.avatar}
                      alt={tutorial.author.name}
                      className="w-6 h-6 rounded-full"
                    />
                    <span>{tutorial.author.name}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(tutorial.publishedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{tutorial.readingTime}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {tutorial.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                  {tutorial.tags.length > 4 && (
                    <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
                      +{tutorial.tags.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2 ml-6">
                <button
                  onClick={handleBookmarkClick}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
                >
                  {bookmarked ? (
                    <BookmarkCheck className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                  ) : (
                    <Bookmark className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  )}
                </button>
                <div className="flex items-center space-x-1 text-primary-600 dark:text-primary-400 group-hover:translate-x-1 transition-transform">
                  <span className="text-sm font-medium">Read</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="group relative"
    >
      <Link to={`/tutorial/${tutorial.slug}`} className="block">
        <div className="tutorial-card relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-transparent to-purple-50/50 dark:from-primary-900/20 dark:via-transparent dark:to-purple-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Badges */}
          <div className="absolute top-[-2px] left-0 z-10 flex flex-wrap gap-2">
            {tutorial.isNew && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="px-2 py-1 text-xs font-bold text-white bg-gradient-to-r from-green-500 to-emerald-500 rounded shadow-lg"
              >
                NEW
              </motion.span>
            )}
            {tutorial.isTrending && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 }}
                className="px-2 py-1 text-xs font-bold text-white bg-gradient-to-r from-orange-500 to-red-500 rounded shadow-lg flex items-center gap-1"
              >
                <TrendingUp className="w-3 h-3" />
                HOT
              </motion.span>
            )}
          </div>

          {/* Bookmark Button */}
          <button
            onClick={handleBookmarkClick}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 hover:scale-110 transition-all duration-300 shadow-lg"
            aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
          >
            {bookmarked ? (
              <BookmarkCheck className="w-4 h-4 text-primary-600 dark:text-primary-400" />
            ) : (
              <Bookmark className="w-4 h-4 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400" />
            )}
          </button>

          <div className="p-6 relative z-10 h-full flex flex-col">
            {/* Category & Difficulty */}
            <div className="flex items-center justify-between mb-4">
              {/* <span className="px-3 py-1 text-xs font-semibold bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full">
                {tutorial.category}
              </span> */}
              <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getDifficultyColor(tutorial.difficulty)}`}>
                {tutorial.difficulty}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
              {tutorial.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3 leading-relaxed flex-1">
              {tutorial.description}
            </p>

            {/* Author & Meta */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img
                  src={tutorial.author.avatar}
                  alt={tutorial.author.name}
                  className="w-8 h-8 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {tutorial.author.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(tutorial.publishedDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{tutorial.readingTime}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {tutorial.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center gap-1"
                >
                  <Tag className="w-3 h-3" />
                  {tag}
                </span>
              ))}
              {tutorial.tags.length > 3 && (
                <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
                  +{tutorial.tags.length - 3}
                </span>
              )}
            </div>

            {/* Read Button */}
            <motion.div
              // whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full"
            >
              <div className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-xl hover:from-primary-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl group/button">
                <BookOpen className="w-4 h-4 group-hover/button:rotate-12 transition-transform duration-300" />
                <span className="font-medium">Read Tutorial</span>
                <ArrowRight className="w-4 h-4 group-hover/button:translate-x-1 transition-transform duration-300" />
              </div>
            </motion.div>
          </div>

          {/* Hover glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600/0 via-purple-600/0 to-indigo-600/0 group-hover:from-primary-600/5 group-hover:via-purple-600/5 group-hover:to-indigo-600/5 rounded-2xl transition-all duration-500 pointer-events-none"></div>
        </div>
      </Link>
    </motion.div>
  );
};

export default TutorialCard;