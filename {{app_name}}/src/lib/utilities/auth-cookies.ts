import { browser } from '$app/environment';

/**
 * Définit le cookie d'authentification artificiel
 * À appeler après une connexion réussie
 */
export function setAuthCookie(): void {
    if (!browser) return;
    
    // Cookie valide pour 7 jours, accessible via JS, sécurisé en HTTPS
    // Note: On évite HttpOnly pour permettre l'accès via document.cookie
    const isSecure = window.location.protocol === 'https:';
    document.cookie = `is_authenticated=true; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Strict${
        isSecure ? '; Secure' : ''
    }`;
    localStorage.setItem('is_authenticated', 'true');
}

/**
 * Supprime le cookie d'authentification artificiel
 * À appeler lors de la déconnexion
 */
export function removeAuthCookie(): void {
    if (!browser) return;
    
    const isSecure = window.location.protocol === 'https:';
    document.cookie = `is_authenticated=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${
        isSecure ? '; Secure' : ''
    }`;
    localStorage.removeItem('is_authenticated');
}

/**
 * Vérifie si le cookie d'authentification existe côté client
 * Utilise une approche hybride : cookie + localStorage pour la compatibilité HTTPS
 */
export function hasAuthCookie(): boolean {
    if (!browser) return false;
    
    // Vérifier d'abord le cookie
    const cookieExists = document.cookie
        .split(';')
        .some(cookie => cookie.trim().startsWith('is_authenticated=true'));
    
    // Si le cookie n'est pas trouvé, vérifier localStorage (fallback pour HTTPS)
    if (!cookieExists) {
        return localStorage.getItem('is_authenticated') === 'true';
    }
    
    return cookieExists;
}

/**
 * Synchronise le store avec le cookie (utile au démarrage de l'app)
 */
export function syncAuthState(): boolean {
    return hasAuthCookie();
}
