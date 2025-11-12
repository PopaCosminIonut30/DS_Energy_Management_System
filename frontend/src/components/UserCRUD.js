import React, { useState, useEffect } from 'react';
import authApi from '../api/AuthApi';

const UserCRUD = () => {
    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState({
        username: '',
        role: 'CLIENT',
        address: '',
        email: '',
    });
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await authApi.get('/api/users');
            setUsers(response.data);
        } catch (err) {
            setError('Failed to fetch users');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            if (editingId) {
                await authApi.put(`/api/users/${editingId}`, formData);
            } else {
                await authApi.post('/api/users', formData);
            }
            fetchUsers();
            resetForm();
        } catch (err) {
            setError(err.response?.data?.message || 'Operation failed');
        }
    };

    const handleEdit = (user) => {
        setFormData({
            username: user.username,
            role: user.role,
            address: user.address || '',
            email: user.email || '',
        });
        setEditingId(user.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await authApi.delete(`/api/users/${id}`);
                fetchUsers();
            } catch (err) {
                setError('Failed to delete user');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            username: '',
            role: 'CLIENT',
            address: '',
            email: '',
        });
        setEditingId(null);
    };

    return (
        <div className="crud-section">
            <h3>User Management</h3>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="crud-form">
                <input
                    type="text"
                    placeholder="Username"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    required
                />
                <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                    <option value="ADMIN">ADMIN</option>
                    <option value="CLIENT">CLIENT</option>
                </select>
                <input
                    type="text"
                    placeholder="Address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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

            <table className="data-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Role</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.username}</td>
                        <td>{user.role}</td>
                        <td>{user.email}</td>
                        <td>{user.address}</td>
                        <td>
                            <button onClick={() => handleEdit(user)} className="btn-edit">
                                Edit
                            </button>
                            <button onClick={() => handleDelete(user.id)} className="btn-delete">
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

export default UserCRUD;