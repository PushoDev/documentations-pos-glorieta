import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { sidebarItems } from '../data/sidebarData';
import { useLanguage } from '../contexts/LanguageContext';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { currentLanguage } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0, x: -300 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <motion.aside
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-80 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 overflow-y-auto h-[calc(100vh-64px)]"
    >
      <div className="p-6">
        <motion.div
          variants={itemVariants}
          className="mb-8"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Navegación
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </motion.div>

        <nav className="space-y-3">
          {sidebarItems.map((item) => {
            const isActive = location.pathname === item.path;
            const title = currentLanguage.code === 'es' ? item.titleEs : item.titleEn;
            const description = currentLanguage.code === 'es' ? item.descriptionEs : item.descriptionEn;

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to={item.path}
                  className={`block p-4 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl flex-shrink-0 mt-1">
                      {item.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm mb-1 truncate">
                        {title}
                      </h3>
                      <p className={`text-xs leading-relaxed ${
                        isActive ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                      }`}>
                        {description}
                      </p>
                      {item.adminOnly && (
                        <span className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                          isActive 
                            ? 'bg-white/20 text-white' 
                            : 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                        }`}>
                          Admin
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </nav>
      </div>
    </motion.aside>
  );
};

export default Sidebar;