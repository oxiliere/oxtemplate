import {
    Users, MessageSquare, FileText, BarChart3, Settings,
    CreditCard, Database, Globe, Lock, Smartphone, Mail,
    Calendar, ShoppingCart, Building2, Briefcase, GraduationCap,
    Heart, Code, Server, Cloud, Target, Camera, Music,
    Video, Calculator, Shield, Activity, Package,
    type IconProps
} from '@lucide/svelte';
import type { Component } from 'svelte';


type Icon = Component<IconProps, {}>;

/**
 * Mapping des icônes d'applications essentielles par nom/codename
 * Icône fallback : Package pour les applications sans icône spécifique
 */
export const APPS_ICON: Record<string, Icon> = {
    // Gestion d'équipe et RH
    'users': Users,
    'team': Users,
    'hr': Users,
    'crm': Users,
    
    // Communication
    'chat': MessageSquare,
    'messaging': MessageSquare,
    'slack': MessageSquare,
    'teams': MessageSquare,
    'discord': MessageSquare,
    'mail': Mail,
    'email': Mail,
    
    // Documentation
    'docs': FileText,
    'wiki': FileText,
    'notion': FileText,
    'confluence': FileText,
    
    // Analytics et reporting
    'analytics': BarChart3,
    'dashboard': BarChart3,
    'reports': BarChart3,
    
    // Administration
    'settings': Settings,
    'admin': Settings,
    'config': Settings,
    
    // Finance
    'finance': CreditCard,
    'accounting': Calculator,
    'billing': CreditCard,
    'stripe': CreditCard,
    'paypal': CreditCard,
    
    // Base de données
    'database': Database,
    'mysql': Database,
    'postgresql': Database,
    'mongodb': Database,
    
    // Web
    'web': Globe,
    'website': Globe,
    'wordpress': Globe,
    
    // Sécurité
    'security': Lock,
    'auth': Lock,
    'firewall': Shield,
    
    // Mobile
    'mobile': Smartphone,
    'app': Smartphone,
    
    // Calendrier
    'calendar': Calendar,
    'schedule': Calendar,
    
    // E-commerce
    'shop': ShoppingCart,
    'ecommerce': ShoppingCart,
    'shopify': ShoppingCart,
    
    // Entreprise
    'business': Building2,
    'office': Building2,
    'erp': Building2,
    
    // Services professionnels
    'consulting': Briefcase,
    'services': Briefcase,
    
    // Éducation
    'education': GraduationCap,
    'learning': GraduationCap,
    
    // Santé
    'health': Heart,
    'medical': Heart,
    
    // Développement
    'dev': Code,
    'development': Code,
    'git': Code,
    'github': Code,
    
    // Infrastructure
    'server': Server,
    'hosting': Server,
    'cloud': Cloud,
    'aws': Cloud,
    'azure': Cloud,
    
    // Gestion de projet
    'project': Target,
    'task': Target,
    'jira': Target,
    'trello': Target,
    
    // Multimédia
    'photo': Camera,
    'music': Music,
    'video': Video,
    'zoom': Video,
    
    // Monitoring
    'monitoring': Activity,
    'performance': Activity,
};

/**
 * Récupère l'icône d'une application par son nom/codename
 * @param appName - Nom ou codename de l'application
 * @param fallback - Icône par défaut si aucune correspondance n'est trouvée
 * @returns L'icône Lucide correspondante
 */
export function getAppIcon(appName: string, fallback: Icon = Package): Icon {
    if (!appName) return fallback;
    
    // Normaliser le nom (minuscules, remplacer espaces et caractères spéciaux par des tirets)
    const normalizedName = appName
        .toLowerCase()
        .trim()
        .replace(/[\s_\.]+/g, '-')
        .replace(/[^\w-]/g, '');
    
    // Chercher d'abord avec le nom exact
    if (APPS_ICON[normalizedName]) {
        return APPS_ICON[normalizedName];
    }
    
    // Chercher avec le nom original en minuscules
    const lowerName = appName.toLowerCase().trim();
    if (APPS_ICON[lowerName]) {
        return APPS_ICON[lowerName];
    }
    
    // Chercher par mots-clés partiels
    const keywords = normalizedName.split('-');
    for (const keyword of keywords) {
        if (keyword.length > 2 && APPS_ICON[keyword]) {
            return APPS_ICON[keyword];
        }
    }
    
    // Retourner l'icône par défaut
    return fallback;
}

/**
 * Vérifie si une icône existe pour une application donnée
 * @param appName - Nom ou codename de l'application
 * @returns true si une icône spécifique existe, false sinon
 */
export function hasAppIcon(appName: string): boolean {
    if (!appName) return false;
    
    const normalizedName = appName
        .toLowerCase()
        .trim()
        .replace(/[\s_\.]+/g, '-')
        .replace(/[^\w-]/g, '');
    
    return !!(APPS_ICON[normalizedName] || APPS_ICON[appName.toLowerCase().trim()]);
};
