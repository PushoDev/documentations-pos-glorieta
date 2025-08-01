export interface User {
  id: string;
  name: string;
  role: 'admin' | 'vendedor';
  email: string;
}

export interface SidebarItem {
  id: string;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  icon: string;
  path: string;
  adminOnly?: boolean;
  features: {
    es: string[];
    en: string[];
  };
}

export interface Language {
  code: 'es' | 'en';
  name: string;
  flag: string;
}

export interface Theme {
  mode: 'light' | 'dark';
}