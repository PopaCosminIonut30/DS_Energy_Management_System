import React, { useState, useEffect } from 'react';
import authApi from '../api/AuthApi';

const DeviceCRUD = () => {
    const [devices, setDevices] = useState([]);
    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        maximumConsumption: '',
    });
    const [editingId, setEditingId] = useState(null);
    const [assignDeviceId, setAssignDeviceId] = useState('');
    const [assignUserId, setAssignUserId] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetchDevices();
        fetchUsers();
    }, []);

    const fetchDevices = async () => {
        try {
            const response = await authApi.get('/api/devices');
            setDevices(response.data);
        } catch (err) {
            setError('Failed to fetch devices');
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await authApi.get('/api/users');
            setUsers(response.data);
        } catch (err) {
            console.error('Failed to fetch users for assignment');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            if (editingId) {
                await authApi.put(`/api/devices/${editingId}`, formData);
            } else {
                await authApi.post('/api/devices', formData);
            }
            fetchDevices();
            resetForm();
        } catch (err) {
            setError(err.response?.data?.message || 'Operation failed');
        }
    };

    const handleEdit = (device) => {
        setFormData({
            name: device.name,
            maximumConsumption: device.maximumConsumption,
        });
        setEditingId(device.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this device?')) {
            try {
                await authApi.delete(`/api/devices/${id}`);
                fetchDevices();
            } catch (err) {
                setError('Failed to delete device');
            }
        }
    };

    const handleAssignment = async (e) => {
        e.preventDefault();
        setError('');

        if (!assignDeviceId || !assignUserId) {
            setError('Please select both device and user');
            return;
        }

        try {
            await authApi.post(`/api/devices/${assignDeviceId}/assign/${assignUserId}`);
            fetchDevices();
            setAssignDeviceId('');
            setAssignUserId('');
            alert('Device assigned successfully!');
        } catch (err) {
            setError(err.response?.data?.message || 'Assignment failed');
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            maximumConsumption: '',
        });
        setEditingId(null);
    };

    return (
        <div className="crud-section">
            <h3>Device Management</h3>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="crud-form">
                <input
                    type="text"
                    placeholder="Device Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                />
                <input
                    type="number"
                    step="0.01"
                    placeholder="Maximum Consumption (kW)"
                    value={formData.maximumConsumption}
                    onChange={(e) => setFormData({ ...formData, maximumConsumption: e.target.value })}
                    required
                />
                <div className="form-buttons">
                    <button type="submit" className="btn-primary">
                        {editingId ? 'Update' : 'Create'}
                    </button>
                    {editingId && (
                        <button type="button" onClick={resetForm} className="btn-secondary">
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <div className="assignment-section">
                <h4>Assign Device to User</h4>
                <form onSubmit={handleAssignment} className="assignment-form">
                    <select
                        value={assignDeviceId}
                        onChange={(e) => setAssignDeviceId(e.target.value)}
                        required
                    >
                        <option value="">Select Device</option>
                        {devices.map((device) => (
                            <option key={device.id} value={device.id}>
                                {device.name} (ID: {device.id})
                            </option>
                        ))}
                    </select>
                    <select
                        value={assignUserId}
                        onChange={(e) => setAssignUserId(e.target.value)}
                        required
                    >
                        <option value="">Select User</option>
                        {users.map((user) => (
                            <option key={user.id} value={user.id}>
                                {user.username} - {user.role}
                            </option>
                        ))}
                    </select>
                    <button type="submit" className="btn-primary">
                        Assign
                    </button>
                </form>
            </div>

            <table className="data-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Max Consumption (kW)</th>
                    <th>Assigned User ID</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {devices.map((device) => (
                    <tr key={device.id}>
                        <td>{device.id}</td>
                        <td>{device.name}</td>
                        <td>{device.maximumConsumption}</td>
                        <td>{device.assignedUserId || 'Unassigned'}</td>
                        <td>
                            <button onClick={() => handleEdit(device)} className="btn-edit">
                                Edit
                            </button>
                            <button onClick={() => handleDelete(device.id)} className="btn-delete">
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default DeviceCRUD;