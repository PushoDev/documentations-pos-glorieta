import { SidebarItem } from '../types';

export const sidebarItems: SidebarItem[] = [
  {
    id: 'general-options',
    titleEs: 'Opciones Generales',
    titleEn: 'General Options',
    descriptionEs: 'Gestión de compras, ventas, transacciones y remesas del sistema',
    descriptionEn: 'Management of purchases, sales, transactions and remittances',
    icon: '⚙️',
    path: '/general-options',
    features: {
      es: ['Compra de productos (Solo Admin)', 'Gestión de ventas', 'Control de transacciones', 'Manejo de remesas'],
      en: ['Product purchases (Admin only)', 'Sales management', 'Transaction control', 'Remittance handling']
    }
  },
  {
    id: 'logistics',
    titleEs: 'Logística',
    titleEn: 'Logistics',
    descriptionEs: 'Dashboard completo con gráficos y métricas del negocio',
    descriptionEn: 'Complete dashboard with business graphics and metrics',
    icon: '📊',
    path: '/logistics',
    features: {
      es: ['Gráficos interactivos', 'Métricas de rendimiento', 'Gestión multi-moneda (USD, EUR, MLC, CUP)', 'Reportes visuales'],
      en: ['Interactive charts', 'Performance metrics', 'Multi-currency management (USD, EUR, MLC, CUP)', 'Visual reports']
    }
  },
  {
    id: 'warehouses',
    titleEs: 'Almacenes/Tiendas',
    titleEn: 'Warehouses/Stores',
    descriptionEs: 'Administración completa de almacenes y tiendas',
    descriptionEn: 'Complete warehouse and store administration',
    icon: '🏪',
    path: '/warehouses',
    features: {
      es: ['Gestión de ubicaciones', 'Asignación de responsables', 'Control de inventario por almacén', 'Configuración de tiendas'],
      en: ['Location management', 'Manager assignment', 'Inventory control per warehouse', 'Store configuration']
    }
  },
  {
    id: 'movements',
    titleEs: 'Movimientos',
    titleEn: 'Movements',
    descriptionEs: 'Transferencia de productos entre almacenes',
    descriptionEn: 'Product transfers between warehouses',
    icon: '🔄',
    path: '/movements',
    features: {
      es: ['Transferencias inter-almacén', 'Historial de movimientos', 'Validación automática', 'Trazabilidad completa'],
      en: ['Inter-warehouse transfers', 'Movement history', 'Automatic validation', 'Complete traceability']
    }
  },
  {
    id: 'categories',
    titleEs: 'Categorías',
    titleEn: 'Categories',
    descriptionEs: 'Organización y clasificación de productos',
    descriptionEn: 'Product organization and classification',
    icon: '📂',
    path: '/categories',
    features: {
      es: ['Jerarquía de categorías', 'Etiquetas personalizadas', 'Filtros avanzados', 'Subcategorías ilimitadas'],
      en: ['Category hierarchy', 'Custom tags', 'Advanced filters', 'Unlimited subcategories']
    }
  },
  {
    id: 'products',
    titleEs: 'Productos',
    titleEn: 'Products',
    descriptionEs: 'Catálogo completo de productos del sistema',
    descriptionEn: 'Complete system product catalog',
    icon: '📦',
    path: '/products',
    features: {
      es: ['Gestión de SKU', 'Precios multi-moneda', 'Imágenes y descripciones', 'Variantes de producto'],
      en: ['SKU management', 'Multi-currency pricing', 'Images and descriptions', 'Product variants']
    }
  },
  {
    id: 'inventory',
    titleEs: 'Inventario Disponible',
    titleEn: 'Available Inventory',
    descriptionEs: 'Control de stock disponible por almacén y vendedor',
    descriptionEn: 'Available stock control per warehouse and seller',
    icon: '📋',
    path: '/inventory',
    features: {
      es: ['Stock en tiempo real', 'Asignación por vendedor', 'Alertas de inventario bajo', 'Reportes de disponibilidad'],
      en: ['Real-time stock', 'Seller assignment', 'Low inventory alerts', 'Availability reports']
    }
  },
  {
    id: 'suppliers',
    titleEs: 'Proveedores',
    titleEn: 'Suppliers',
    descriptionEs: 'Gestión de proveedores y origen de productos',
    descriptionEn: 'Supplier management and product sourcing',
    icon: '🏭',
    path: '/suppliers',
    features: {
      es: ['Directorio completo', 'Historial de compras', 'Evaluación de proveedores', 'Términos y condiciones'],
      en: ['Complete directory', 'Purchase history', 'Supplier evaluation', 'Terms and conditions']
    }
  },
  {
    id: 'accounts',
    titleEs: 'Cuentas',
    titleEn: 'Accounts',
    descriptionEs: 'Administración de cuentas monetarias del negocio',
    descriptionEn: 'Business monetary account administration',
    icon: '💰',
    path: '/accounts',
    features: {
      es: ['Cuentas bancarias', 'Billeteras digitales', 'Conciliación automática', 'Flujo de caja'],
      en: ['Bank accounts', 'Digital wallets', 'Automatic reconciliation', 'Cash flow']
    }
  },
  {
    id: 'clients',
    titleEs: 'Clientes',
    titleEn: 'Clients',
    descriptionEs: 'Base de datos de clientes físicos y asociados',
    descriptionEn: 'Database of physical and associated clients',
    icon: '👥',
    path: '/clients',
    features: {
      es: ['Perfiles detallados', 'Historial de compras', 'Segmentación por almacén', 'Programas de fidelidad'],
      en: ['Detailed profiles', 'Purchase history', 'Warehouse segmentation', 'Loyalty programs']
    }
  },
  {
    id: 'reports',
    titleEs: 'Reportes',
    titleEn: 'Reports',
    descriptionEs: 'Sistema completo de reportes y análisis',
    descriptionEn: 'Complete reporting and analytics system',
    icon: '📈',
    path: '/reports',
    features: {
      es: ['Reportes automatizados', 'Análisis de tendencias', 'Exportación múltiple', 'Dashboards personalizados'],
      en: ['Automated reports', 'Trend analysis', 'Multiple export formats', 'Custom dashboards']
    }
  },
  {
    id: 'employees',
    titleEs: 'Empleados',
    titleEn: 'Employees',
    descriptionEs: 'Gestión de usuarios y empleados del sistema',
    descriptionEn: 'System user and employee management',
    icon: '👤',
    path: '/employees',
    adminOnly: true,
    features: {
      es: ['Creación de usuarios', 'Asignación de almacenes', 'Gestión de permisos', 'Registro de actividad'],
      en: ['User creation', 'Warehouse assignment', 'Permission management', 'Activity logging']
    }
  },
  {
    id: 'tracking',
    titleEs: 'Seguimiento',
    titleEn: 'Tracking',
    descriptionEs: 'Auditoría completa y respaldo de base de datos',
    descriptionEn: 'Complete audit and database backup',
    icon: '🔍',
    path: '/tracking',
    features: {
      es: ['Copia de seguridad automática', 'Log de cambios', 'Auditoría completa', 'Recuperación de datos'],
      en: ['Automatic backup', 'Change log', 'Complete audit', 'Data recovery']
    }
  }
];