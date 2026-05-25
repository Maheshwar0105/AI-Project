import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Calendar, Download, Search, Filter, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Admin = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterDate, setFilterDate] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchRecords();
    }, [filterDate]);

    const fetchRecords = async () => {
        setLoading(true);
        try {
            const { data } = await api.get(`/attendance/all${filterDate ? `?date=${filterDate}` : ''}`);
            setRecords(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async () => {
        try {
            const response = await api.get('/attendance/export', { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'attendance_report.csv');
            document.body.appendChild(link);
            link.click();
        } catch (err) {
            console.error('Export failed', err);
        }
    };

    const filteredRecords = records.filter(r => 
        r.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Admin Panel</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Mange and monitor all employee attendance</p>
                </div>
                <button onClick={handleExport} className="btn-primary">
                    <Download size={18} /> Export CSV
                </button>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '300px', position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: '1rem', top: '0.85rem', color: 'var(--text-muted)' }} />
                    <input 
                        type="text" 
                        placeholder="Search by name or email..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ paddingLeft: '3rem', marginBottom: 0 }}
                    />
                </div>
                <div style={{ width: '200px', position: 'relative' }}>
                    <Filter size={18} style={{ position: 'absolute', left: '1rem', top: '0.85rem', color: 'var(--text-muted)' }} />
                    <input 
                        type="date" 
                        value={filterDate}
                        onChange={(e) => setFilterDate(e.target.value)}
                        style={{ paddingLeft: '3rem', marginBottom: 0 }}
                    />
                </div>
            </div>

            <div className="glass-card" style={{ padding: '0' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table>
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Email</th>
                                <th>Date</th>
                                <th>Login Time</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '3rem' }}>Loading records...</td></tr>
                            ) : filteredRecords.length === 0 ? (
                                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '3rem' }}>No records found matching your criteria.</td></tr>
                            ) : (
                                filteredRecords.map((record) => (
                                    <tr key={record._id}>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700 }}>
                                                    {record.user.name.charAt(0)}
                                                </div>
                                                {record.user.name}
                                            </div>
                                        </td>
                                        <td>{record.user.email}</td>
                                        <td>{record.date}</td>
                                        <td>{new Date(record.loginTime).toLocaleTimeString()}</td>
                                        <td>
                                            <span style={{ 
                                                padding: '0.25rem 0.75rem', 
                                                borderRadius: '1rem', 
                                                fontSize: '0.8rem', 
                                                background: 'rgba(16, 185, 129, 0.1)', 
                                                color: '#10b981',
                                                border: '1px solid rgba(16, 185, 129, 0.2)'
                                            }}>
                                                {record.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Admin;
