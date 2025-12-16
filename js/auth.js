// Authentication Module
// This module handles authentication state and route protection

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAuth, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { firebaseConfig } from './firebase-config.js';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

/**
 * Protect the current page - redirect to login if not authenticated
 * Call this function on every protected page
 */
export function protectPage() {
    onAuthStateChanged(auth, (user) => {
        if (!user) {
            // User is not signed in, redirect to login
            window.location.href = getLoginPath();
        }
    });
}

/**
 * Get the correct path to login.html based on current location
 */
function getLoginPath() {
    const currentPath = window.location.pathname;

    // If we're in a subdirectory (like graficos/mapa-peru/)
    if (currentPath.includes('/graficos/')) {
        return '../../login.html';
    }

    // If we're in the root directory
    return 'login.html';
}

/**
 * Logout the current user
 */
export async function logout() {
    try {
        await signOut(auth);
        window.location.href = getLoginPath();
    } catch (error) {
        console.error('Error signing out:', error);
        alert('Error al cerrar sesión. Por favor, intenta de nuevo.');
    }
}

/**
 * Get current user
 */
export function getCurrentUser() {
    return auth.currentUser;
}

/**
 * Check if user is authenticated (returns a promise)
 */
export function isAuthenticated() {
    return new Promise((resolve) => {
        onAuthStateChanged(auth, (user) => {
            resolve(!!user);
        });
    });
}
