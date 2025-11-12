import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userRole, setUserRole] = useState(null);
    const [jwtToken, setJwtToken] = useState(null);
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        // Load auth state from localStorage on mount
        const token = localStorage.getItem('jwtToken');
        const role = localStorage.getItem('userRole');
        const id = localStorage.getItem('userId');

        if (token && role) {
            setJwtToken(token);
            setUserRole(role);
            setUserId(id);
            setIsAuthenticated(true);
        }
    }, []);

    const register = async (username, password) => {
        try {
            const response = await axios.post('http://localhost/api/auth/register', {
                username,
                password,
            });
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Registration failed'
            };
        }
    };

    const login = async (username, password) => {
        try {
            const response = await axios.post('http://localhost/api/auth/login', {
                username,
                password,
            });

            const { token, userId: id, role } = response.data;

            localStorage.setItem('jwtToken', token);
            localStorage.setItem('userRole', role);
            localStorage.setItem('userId', id);

            setJwtToken(token);
            setUserRole(role);
            setUserId(id);
            setIsAuthenticated(true);

            return { success: true };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Login failed'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('jwtToken');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userId');

        setJwtToken(null);
        setUserRole(null);
        setUserId(null);
        setIsAuthenticated(false);
    };

    const value = {
        isAuthenticated,
        userRole,
        jwtToken,
        userId,
        login,
        logout,
        register,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};