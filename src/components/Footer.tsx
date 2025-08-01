import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-auto"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <span>{t('createdBy')}:</span>
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="https://pushodev.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center space-x-1"
            >
              <span>pushodev</span>
              <ExternalLink size={14} />
            </motion.a>
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
            <span>{t('contact')}:</span>
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="https://pushodev.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400 flex items-center space-x-1"
            >
              <span>pushodev.vercel.app</span>
              <ExternalLink size={14} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="tel:+5355572430"
              className="hover:text-blue-600 dark:hover:text-blue-400 flex items-center space-x-1"
            >
              <Phone size={14} />
              <span>+53 5557 2430</span>
            </motion.a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;