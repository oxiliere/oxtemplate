import { redirect, type Handle } from '@sveltejs/kit';
import { create_url_with_next } from '$lib/utilities/urls';

const PUBLIC_URLS = [
    '/auth/login',
    '/auth/2fa',
    '/auth/register',
    '/auth/forgot-password',
    '/auth/reset-password',
    '/auth/r'  // Route de redirection pour les utilisateurs non authentifiés
];

const STATIC_PATHS = [
    '/_app',
    '/favicon.ico',
    '/robots.txt',
    '/sitemap.xml'
];

function isPublicRoute(pathname: string): boolean {
    // Permettre toutes les routes commençant par /auth/
    if (pathname.startsWith('/auth/')) {
        return true;
    }
    
    return PUBLIC_URLS.some(url => pathname.startsWith(url)) ||
           STATIC_PATHS.some(path => pathname.startsWith(path));
}

function isAuthenticated(event: any): boolean {
    // Vérifier le cookie artificiel défini côté client
    const isAuth = event.cookies.get('is_authenticated');
    return isAuth === 'true';
}

export const handle: Handle = async ({ event, resolve }) => {
    const { pathname } = event.url;
    
    // Skip authentication for public routes and static assets
    if (isPublicRoute(pathname)) {
        return await resolve(event);
    }
    
    // Check authentication
    if (!isAuthenticated(event)) {
        throw redirect(302, create_url_with_next('/auth/r', undefined, event.url));
    }
    
    const response = await resolve(event);
    return response;
};
