/**
 * Funciones de Autenticación
 */

// Verificar si el usuario está autenticado
function isAuthenticated() {
    const token = localStorage.getItem('token');
    return token !== null;
}

// Obtener datos del usuario actual
function getCurrentUser() {
    const usuario = localStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario) : null;
}

// Obtener token
function getToken() {
    return localStorage.getItem('token');
}

// Cerrar sesión
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
}

// Verificar autenticación y redirigir si no está autenticado
function checkAuth() {
    if (!isAuthenticated()) {
        window.location.href = '../pages/login.html';
    }
}

// Guardar sesión
function saveSession(token, usuario) {
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', JSON.stringify(usuario));
}