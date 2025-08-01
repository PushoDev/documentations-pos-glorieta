import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  currentLanguage: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const languages: Language[] = [
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'en', name: 'English', flag: '🇺🇸' }
];

const translations = {
  es: {
    title: 'Documentación del Proyecto',
    subtitle: 'Sistema de Gestión Empresarial con Laravel + React',
    overview: 'Resumen General',
    features: 'Características',
    roles: 'Roles de Usuario',
    admin: 'Administrador',
    seller: 'Vendedor',
    generalOptions: 'Opciones Generales',
    logistics: 'Logística',
    warehouses: 'Almacenes',
    movements: 'Movimientos',
    categories: 'Categorías',
    products: 'Productos',
    inventory: 'Inventario Disponible',
    suppliers: 'Proveedores',
    accounts: 'Cuentas',
    clients: 'Clientes',
    reports: 'Reportes',
    employees: 'Empleados',
    tracking: 'Seguimiento',
    createdBy: 'Creado por',
    contact: 'Contacto'
  },
  en: {
    title: 'Project Documentation',
    subtitle: 'Business Management System with Laravel + React',
    overview: 'Overview',
    features: 'Features',
    roles: 'User Roles',
    admin: 'Administrator',
    seller: 'Seller',
    generalOptions: 'General Options',
    logistics: 'Logistics',
    warehouses: 'Warehouses',
    movements: 'Movements',
    categories: 'Categories',
    products: 'Products',
    inventory: 'Available Inventory',
    suppliers: 'Suppliers',
    accounts: 'Accounts',
    clients: 'Clients',
    reports: 'Reports',
    employees: 'Employees',
    tracking: 'Tracking',
    createdBy: 'Created by',
    contact: 'Contact'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return saved ? JSON.parse(saved) : languages[0];
  });

  useEffect(() => {
    localStorage.setItem('language', JSON.stringify(currentLanguage));
  }, [currentLanguage]);

  const toggleLanguage = () => {
    const newLang = currentLanguage.code === 'es' ? languages[1] : languages[0];
    setCurrentLanguage(newLang);
  };

  const t = (key: string): string => {
    return translations[currentLanguage.code][key as keyof typeof translations.es] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};