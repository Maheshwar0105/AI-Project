import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Calendar, User, Clock, CheckCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const { data } = await api.get('/attendance/my');
                setAttendance(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAttendance();
    }, []);

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}
            >
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>User Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Welcome back, <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{user?.name}</span></p>
                </div>
                {!user?.isFaceRegistered && (
                    <div className="glass-card" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid rgba(236, 72, 153, 0.3)' }}>
                        <ShieldCheck color="#ec4899" />
                        <div>
                            <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>Face Not Registered</p>
                            <a href="/face-register" style={{ fontSize: '0.8rem', color: '#ec4899', textDecoration: 'underline' }}>Register Now</a>
                        </div>
                    </div>
                )}
            </motion.div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <div className="glass-card">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Presence</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '0.75rem' }}>
                            <CheckCircle size={24} />
                        </div>
                        <h2 style={{ fontSize: '2rem' }}>{attendance.length} Days</h2>
                    </div>
                </div>
                <div className="glass-card">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Account Status</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', borderRadius: '0.75rem' }}>
                            <User size={24} />
                        </div>
                        <h2 style={{ fontSize: '1.5rem' }}>{user?.role?.toUpperCase()}</h2>
                    </div>
                </div>
                <div className="glass-card">
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Last Login</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '0.75rem', background: 'rgba(236, 72, 153, 0.1)', color: 'var(--secondary)', borderRadius: '0.75rem' }}>
                            <Clock size={24} />
                        </div>
                        <h2 style={{ fontSize: '1.2rem' }}>{attendance[0] ? new Date(attendance[0].loginTime).toLocaleTimeString() : 'N/A'}</h2>
                    </div>
                </div>
            </div>

            <div className="glass-card" style={{ padding: '0' }}>
                <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar size={20} color="var(--primary)" /> Attendance History
                    </h3>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Login Time</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="3" style={{ textAlign: 'center', padding: '3rem' }}>Loading records...</td></tr>
                            ) : attendance.length === 0 ? (
                                <tr><td colSpan="3" style={{ textAlign: 'center', padding: '3rem' }}>No attendance records found.</td></tr>
                            ) : (
                                attendance.map((record) => (
                                    <tr key={record._id}>
                                        <td>{new Date(record.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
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

export default Dashboard;
