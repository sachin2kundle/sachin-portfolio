import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_PROJECTS } from '../data/config';

export default function SearchBar({ currentPage, setCurrentPage, setMobileMenuOpen }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const searchRef = useRef(null);

  const pages = [
    { name: 'Home', label: 'Home' },
    { name: 'About', label: 'About' },
    { name: 'About & Work', label: 'About & Work' },
    { name: 'Work', label: 'Work' },
    { name: 'Contact', label: 'Contact' }
  ];

  // Generate suggestions based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    
    // Search in pages
    const pageMatches = pages.filter(page =>
      page.label.toLowerCase().includes(query)
    );

    // Search in portfolio projects
    const projectMatches = PORTFOLIO_PROJECTS.filter(project =>
      project.title.toLowerCase().includes(query) ||
      project.category.toLowerCase().includes(query)
    );

    // Search in skills keywords
    const skillMatches = [
      'Graphic Design',
      'Branding',
      'Social Media Design',
      'Portfolio',
      'Skills',
      'Typography',
      'Photo Editing'
    ].filter(skill =>
      skill.toLowerCase().includes(query)
    ).map(skill => ({ type: 'skill', label: skill }));

    const combined = [
      ...pageMatches.map(p => ({ type: 'page', ...p })),
      ...projectMatches.map(p => ({ type: 'project', ...p })),
      ...skillMatches
    ];

    setSuggestions(combined.slice(0, 8)); // Limit to 8 suggestions
  }, [searchQuery]);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'page') {
      setCurrentPage(suggestion.name);
    } else if (suggestion.type === 'skill') {
      if (suggestion.label === 'Skills') {
        setCurrentPage('About');
      } else {
        setCurrentPage('Work');
      }
    } else if (suggestion.type === 'project') {
      setCurrentPage('Work');
    }
    
    setSearchQuery('');
    setIsOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative" ref={searchRef}>
      {/* Search Button/Input Container */}
      <motion.div
        className="flex items-center gap-2"
        layout
      >
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg hover:bg-white/10 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Search size={20} className="text-gray-300" />
        </motion.button>

        {/* Search Input - Desktop and expanded mobile */}
        <AnimatePresence>
          {isOpen && (
            <motion.input
              type="text"
              placeholder="Search pages, projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '200px', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:border-amber-400/50 backdrop-blur-sm"
            />
          )}
        </AnimatePresence>

        {/* Clear button */}
        {isOpen && searchQuery && (
          <motion.button
            onClick={() => setSearchQuery('')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="p-1 hover:bg-white/10 rounded transition"
          >
            <X size={16} className="text-gray-300" />
          </motion.button>
        )}
      </motion.div>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {isOpen && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 mt-2 w-80 bg-gray-900/95 backdrop-blur-lg border border-white/10 rounded-lg shadow-2xl z-50 overflow-hidden"
          >
            <div className="max-h-96 overflow-y-auto">
              {suggestions.map((suggestion, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full px-4 py-3 text-left hover:bg-white/5 transition border-b border-white/5 last:border-b-0 flex items-center justify-between group"
                  whileHover={{ paddingLeft: '20px' }}
                >
                  <div className="flex-1">
                    <p className="text-sm text-white font-medium">
                      {suggestion.type === 'page' && suggestion.label}
                      {suggestion.type === 'project' && suggestion.title}
                      {suggestion.type === 'skill' && suggestion.label}
                    </p>
                    {suggestion.type === 'project' && (
                      <p className="text-xs text-gray-400">
                        {suggestion.category}
                      </p>
                    )}
                    {suggestion.type === 'skill' && (
                      <p className="text-xs text-gray-400">Skill</p>
                    )}
                    {suggestion.type === 'page' && (
                      <p className="text-xs text-gray-400">Page</p>
                    )}
                  </div>
                  <span className="text-gray-500 group-hover:text-amber-400 transition">→</span>
                </motion.button>
              ))}
            </div>

            {/* Empty state message */}
            {searchQuery && suggestions.length === 0 && (
              <div className="px-4 py-6 text-center">
                <p className="text-sm text-gray-400">No results found for "{searchQuery}"</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
