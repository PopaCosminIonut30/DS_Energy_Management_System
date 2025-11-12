import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import UserCRUD from './UserCRUD';
import DeviceCRUD from './DeviceCRUD';
import './Dashboard.css';

const AdminDashboard = () => {
    const { isAuthenticated, userRole, logout } = useAuth();

    if (!isAuthenticated || userRole !== 'ADMIN') {
        return <Navigate to="/login" />;
    }

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>Admin Dashboard</h1>
                <button onClick={logout} className="btn-logout">
                    Logout
                </button>
            </header>

            <div className="dashboard-content">
                <UserCRUD />
                <DeviceCRUD />
            </div>
        </div>
    );
};

export default AdminDashboard;