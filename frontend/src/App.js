import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginRegisterPage from './components/LoginRegisterPage';
import AdminDashboard from './components/AdminDashboard';
import ClientDashboard from './components/ClientDashboard';
import './App.css';

const ProtectedRoute = () => {
    const { isAuthenticated, userRole } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }

    if (userRole === 'ADMIN') {
        return <AdminDashboard />;
    } else if (userRole === 'CLIENT') {
        return <ClientDashboard />;
    } else {
        return <Navigate to="/login" />;
    }
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="App">
                    <Routes>
                        <Route path="/login" element={<LoginRegisterPage />} />
                        <Route path="/" element={<ProtectedRoute />} />
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;