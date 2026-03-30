import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('access_token');
    
    if (!token) {
        // Redirect to login if not authenticated
        return <Navigate to="/login" replace />;
    }
    
    // Check if token is expired
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const exp = payload.exp * 1000; // Convert to milliseconds
        const now = Date.now();
        
        if (exp < now) {
            // Token expired
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            return <Navigate to="/login" replace />;
        }
    } catch (err) {
        // Invalid token
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        return <Navigate to="/login" replace />;
    }
    
    return children;
};

export default ProtectedRoute;