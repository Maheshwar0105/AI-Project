import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, UserPlus, LogIn, CalendarCheck } from 'lucide-react';

const Card = ({ icon: Icon, title, description, to, color }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        className="glass-card" 
        style={{ flex: 1, minWidth: '250px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
    >
        <div style={{ padding: '1rem', borderRadius: '1rem', background: `${color}20`, color: color, marginBottom: '1.5rem' }}>
            <Icon size={40} />
        </div>
        <h3 style={{ marginBottom: '1rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>{description}</p>
        <Link to={to} className="btn-primary" style={{ width: '100%', background: color }}>
            {title}
        </Link>
    </motion.div>
);

const Home = () => {
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem', position: 'relative' }}>
            <div className="blur-glow-1"></div>
            <div className="blur-glow-2"></div>
            <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '1.5rem', background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                >
                    Face Recognition Attendance
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}
                >
                    Next-generation secure login and attendance marking system powered by AI. 
                    Fast, secure, and touchless identification for modern workplaces.
                </motion.p>
            </div>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <Card 
                    icon={UserPlus} 
                    title="User Registration" 
                    description="Create a new account with your basic details to get started with the system."
                    to="/register"
                    color="#6366f1"
                />
                <Card 
                    icon={ShieldCheck} 
                    title="Face Login" 
                    description="Securely access your account using advanced facial biometric recognition."
                    to="/face-login"
                    color="#ec4899"
                />
                <Card 
                    icon={CalendarCheck} 
                    title="Dashboard" 
                    description="View your attendance history, export reports and manage your profile."
                    to="/dashboard"
                    color="#10b981"
                />
            </div>

            <div style={{ marginTop: '8rem', display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Secure & Reliable AI</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                        Our system uses deep learning models to detect and recognize faces with high precision. 
                        Data is encrypted and stored securely, ensuring privacy and compliance.
                    </p>
                    <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldCheck size={20} color="var(--primary)" /> Real-time detection</li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldCheck size={20} color="var(--primary)" /> Biometric security</li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldCheck size={20} color="var(--primary)" /> Instant marking</li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldCheck size={20} color="var(--primary)" /> CSV Export</li>
                    </ul>
                </div>
                <div style={{ flex: 1, minWidth: '300px', position: 'relative' }}>
                   <div style={{ 
                        width: '100%', 
                        height: '400px', 
                        background: 'linear-gradient(45deg, var(--primary), var(--secondary))',
                        borderRadius: '2rem',
                        opacity: 0.2,
                        filter: 'blur(60px)',
                        position: 'absolute',
                        top: 0,
                        left: 0
                   }}></div>
                   <div className="glass-card" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyItems: 'center', position: 'relative' }}>
                        <div style={{ textAlign: 'center', width: '100%' }}>
                            <ShieldCheck size={120} color="var(--primary)" style={{ marginBottom: '2rem' }} />
                            <h3>AI Powered Security</h3>
                        </div>
                   </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
