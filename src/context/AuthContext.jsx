import { useState } from 'react';
import { AuthContext } from './auth';

// Función para inicializar el usuario desde localStorage
function initializeUser() {
    const savedUser = localStorage.getItem('userSession');
    if (savedUser) {
        try {
            return JSON.parse(savedUser);
        } catch (error) {
            console.error('Error al parsear usuario:', error);
            localStorage.removeItem('userSession');
        }
    }

    return null;
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(initializeUser);

    // Login: guardar usuario
    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('userSession', JSON.stringify(userData));
    };

    // Logout: eliminar usuario
    const logout = () => {
        setUser(null);
        localStorage.removeItem('userSession');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading: false }}>
            {children}
        </AuthContext.Provider>
    );
}
