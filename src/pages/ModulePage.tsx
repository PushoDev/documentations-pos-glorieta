import React from 'react';
import { motion } from 'framer-motion';
import { useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { sidebarItems } from '../data/sidebarData';

const ModulePage: React.FC = () => {
  const { moduleId } = useParams();
  const { currentLanguage } = useLanguage();
  
  const module = sidebarItems.find(item => item.path === `/${moduleId}`);
  
  if (!module) {
    return <Navigate to="/" replace />;
  }

  const title = currentLanguage.code === 'es' ? module.titleEs : module.titleEn;
  const description = currentLanguage.code === 'es' ? module.descriptionEs : module.descriptionEn;
  const features = currentLanguage.code === 'es' ? module.features.es : module.features.en;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl mx-auto"
    >
      {/* Breadcrumb */}
      <motion.div variants={itemVariants} className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al inicio</span>
        </Link>
      </motion.div>

      {/* Header */}
      <motion.div variants={itemVariants} className="text-center mb-12">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl"
        >
          <span className="text-4xl">{module.icon}</span>
        </motion.div>
        
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          {title}
        </motion.h1>
        
        <motion.p
          variants={itemVariants}
          className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed"
        >
          {description}
        </motion.p>

        {module.adminOnly && (
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 mt-4 px-4 py-2 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-full text-sm font-medium"
          >
            <AlertCircle className="w-4 h-4" />
            <span>Acceso restringido a Administradores</span>
          </motion.div>
        )}
      </motion.div>

      {/* Features */}
      <motion.div variants={itemVariants} className="mb-12">
        <h2 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">
          Funcionalidades Principales
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02, x: 5 }}
              className="flex items-start space-x-3 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700"
            >
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {feature}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Technology Stack */}
      <motion.div variants={itemVariants} className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          Stack Tecnológico
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Laravel', 'React', 'Inertia.js', 'TypeScript'].map((tech, index) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.8 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-gray-600 px-4 py-3 rounded-xl text-center font-semibold text-gray-800 dark:text-white shadow-md hover:shadow-lg transition-all duration-300"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ModulePage;