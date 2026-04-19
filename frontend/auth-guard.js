/**
 * Early Bird - Frontend Auth Guard
 * Keeps public pages accessible while redirecting protected pages to a login-first flow.
 */
(function () {
    const PRIMARY_TOKEN_KEY = 'token';
    const LEGACY_TOKEN_KEY = 'eb_user_token';
    const PUBLIC_PATHS = ['/', '/index.html', '/login', '/signup', '/register', '/login.html', '/register.html'];
    const AUTH_PATHS = ['/login', '/signup', '/register', '/login.html', '/register.html'];
    const currentPath = window.location.pathname.toLowerCase();
    const searchParams = new URLSearchParams(window.location.search);

    function matchesPath(paths) {
        return paths.some((path) => currentPath === path || currentPath.endsWith(path));
    }

    function getAuthToken() {
        const token = localStorage.getItem(PRIMARY_TOKEN_KEY);
        if (token) {
            return token;
        }

        const legacyToken = localStorage.getItem(LEGACY_TOKEN_KEY);
        if (legacyToken) {
            localStorage.setItem(PRIMARY_TOKEN_KEY, legacyToken);
            return legacyToken;
        }

        return '';
    }

    function redirectToLogin(message) {
        const loginUrl = new URL('index.html', window.location.origin + window.location.pathname);
        loginUrl.searchParams.set('auth', 'login');
        loginUrl.searchParams.set('message', message);
        loginUrl.searchParams.set('redirect', currentPath);
        window.location.replace(loginUrl.toString());
    }

    window.__EB_AUTH_ROUTE__ = {
        auth: searchParams.get('auth') || '',
        message: searchParams.get('message') || ''
    };

    const token = getAuthToken();

    if (token) {
        if (matchesPath(AUTH_PATHS) || ['login', 'signup', 'register'].includes(window.__EB_AUTH_ROUTE__.auth)) {
            window.location.replace('dashboard.html');
        }
        return;
    }

    if (!matchesPath(PUBLIC_PATHS)) {
        redirectToLogin('Please log in to continue.');
    }
})();
