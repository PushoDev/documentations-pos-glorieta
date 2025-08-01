import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Users, BarChart3, Package } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { sidebarItems } from '../data/sidebarData';

const HomePage: React.FC = () => {
  const { currentLanguage, t } = useLanguage();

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

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      titleEs: 'Sistema de Roles',
      titleEn: 'Role System',
      descEs: 'Control granular con roles de administrador y vendedor',
      descEn: 'Granular control with administrator and seller roles'
    },
    {
      icon: <Users className="w-8 h-8" />,
      titleEs: 'Gestión Multi-Usuario',
      titleEn: 'Multi-User Management',
      descEs: 'Colaboración eficiente entre múltiples usuarios',
      descEn: 'Efficient collaboration between multiple users'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      titleEs: 'Analytics Avanzado',
      titleEn: 'Advanced Analytics',
      descEs: 'Métricas detalladas y reportes en tiempo real',
      descEn: 'Detailed metrics and real-time reports'
    },
    {
      icon: <Package className="w-8 h-8" />,
      titleEs: 'Inventario Inteligente',
      titleEn: 'Smart Inventory',
      descEs: 'Control automático de stock y movimientos',
      descEn: 'Automatic stock control and movements'
    }
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto"
    >
      {/* Hero Section */}
      <motion.div variants={itemVariants} className="text-center mb-16">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl"
        >
          <span className="text-4xl font-bold text-white">L</span>
        </motion.div>
        
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          {t('title')}
        </motion.h1>
        
        <motion.p
          variants={itemVariants}
          className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          {t('subtitle')}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Explorar Documentación</span>
          <ArrowRight className="w-5 h-5" />
        </motion.div>
      </motion.div>

      {/* Features Grid */}
      <motion.div variants={itemVariants} className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Características Principales
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white mb-4 mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-center mb-3 text-gray-900 dark:text-white">
                {currentLanguage.code === 'es' ? feature.titleEs : feature.titleEn}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-center text-sm leading-relaxed">
                {currentLanguage.code === 'es' ? feature.descEs : feature.descEn}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Modules Overview */}
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Módulos del Sistema
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sidebarItems.slice(0, 6).map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -3 }}
              className="group"
            >
              <Link
                to={item.path}
                className="block bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 h-full"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {currentLanguage.code === 'es' ? item.titleEs : item.titleEn}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                  {currentLanguage.code === 'es' ? item.descriptionEs : item.descriptionEn}
                </p>
                <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                  <span>Ver detalles</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HomePage;