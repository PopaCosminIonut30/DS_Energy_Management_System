import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import authApi from '../api/AuthApi';
import './Dashboard.css';

const ClientDashboard = () => {
    const { isAuthenticated, userRole, logout } = useAuth();
    const [devices, setDevices] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMyDevices();
    }, []);

    const fetchMyDevices = async () => {
        try {
            const response = await authApi.get('/api/devices/my-devices');
            setDevices(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch your devices');
            setLoading(false);
        }
    };

    if (!isAuthenticated || userRole !== 'CLIENT') {
        return <Navigate to="/login" />;
    }

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>Client Dashboard</h1>
                <button onClick={logout} className="btn-logout">
                    Logout
                </button>
            </header>

            <div className="dashboard-content">
                <div className="client-devices">
                    <h2>My Devices</h2>

                    {error && <div className="error-message">{error}</div>}

                    {loading ? (
                        <p>Loading devices...</p>
                    ) : devices.length === 0 ? (
                        <p className="no-data">No devices assigned to you yet.</p>
                    ) : (
                        <table className="data-table">
                            <thead>
                            <tr>
                                <th>Device Name</th>
                                <th>Maximum Consumption (kW)</th>
                                <th>Status</th>
                            </tr>
                            </thead>
                            <tbody>
                            {devices.map((device) => (
                                <tr key={device.id}>
                                    <td>{device.name}</td>
                                    <td>{device.maximumConsumption}</td>
                                    <td className="status-active">Active</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;