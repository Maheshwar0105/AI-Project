import React, { useRef, useState, useEffect } from 'react';
import Webcam from 'react-webcam';
import * as faceapi from 'face-api.js';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { loadModels } from '../utils/faceApi';
import { Camera, RefreshCw, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FaceLogin = () => {
    const webcamRef = useRef(null);
    const [modelsLoaded, setModelsLoaded] = useState(false);
    const [searching, setSearching] = useState(false);
    const [status, setStatus] = useState('Loading models...');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    useEffect(() => {
        let cleanupInterval = null;

        const init = async () => {
            const loaded = await loadModels(faceapi);
            if (loaded) {
                setModelsLoaded(true);
                setStatus('Models loaded. Scanning for face...');
                cleanupInterval = startAutoLogin();
            } else {
                setStatus('Failed to load AI models.');
            }
        };
        init();

        return () => {
            if (cleanupInterval) cleanupInterval();
        };
    }, []);

    const startAutoLogin = () => {
        const interval = setInterval(async () => {
            if (webcamRef.current && webcamRef.current.video.readyState === 4 && !searching) {
                await detectAndLogin();
            }
        }, 1200);
        return () => clearInterval(interval);
    };

    const detectAndLogin = async () => {
        if (!webcamRef.current) return;
        
        try {
            const video = webcamRef.current.video;
            const detection = await faceapi.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
                .withFaceLandmarks()
                .withFaceDescriptor();

            if (detection) {
                setSearching(true);
                setStatus('Authenticating biometric data...');
                
                const descriptorArray = Array.from(detection.descriptor);
                
                const { data } = await api.post('/auth/face-login', { descriptor: descriptorArray });
                
                // If login success, mark attendance automatically
                try {
                    await api.post('/attendance/mark', {}, {
                        headers: { Authorization: `Bearer ${data.token}` }
                    });
                } catch (attErr) {
                    console.log('Attendance already marked or error:', attErr.message);
                }

                login(data);
                setStatus(`Welcome back, ${data.name}!`);
                setTimeout(() => navigate('/dashboard'), 1500);
            }
        } catch (err) {
            setSearching(false);
            if (err.response?.status === 401) {
                setStatus('Face not recognized. Try again.');
            } else {
                console.error(err);
            }
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 2rem', position: 'relative' }} className="animate-fade-in">
            <div className="blur-glow-1"></div>
            <div className="blur-glow-2"></div>

            <div className="glass-card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <h2 style={{ marginBottom: '0.75rem', fontSize: '2rem', background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700 }}>
                    Biometric Authentication
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto 2.5rem auto', lineHeight: 1.6 }}>
                    Look directly at the camera. The system will automatically verify your biometric signature and mark your attendance.
                </p>

                <div className={`camera-container ${searching ? 'camera-container-success' : 'camera-container-active'}`} style={{ 
                    position: 'relative', 
                    width: '100%', 
                    maxWidth: '400px', 
                    margin: '0 auto', 
                    borderRadius: '1.5rem', 
                    overflow: 'hidden', 
                    border: '2px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                    transition: 'all 0.5s' 
                }}>
                    <Webcam
                        audio={false}
                        ref={webcamRef}
                        screenshotFormat="image/jpeg"
                        style={{ width: '100%', display: 'block', transform: 'scaleX(-1)' }}
                        videoConstraints={{ width: 400, height: 400, facingMode: "user" }}
                    />
                    
                    {/* Futuristic scanner animations */}
                    <div className="scanner-overlay"></div>
                    <div className="scanner-scanline"></div>
                    <div className="scanner-corners"></div>
                    <div className="scanner-corner-bottom"></div>

                    {!modelsLoaded && (
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(15, 23, 42, 0.95)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem', zIndex: 5 }}>
                            <RefreshCw className="animate-spin" size={36} color="var(--primary)" />
                            <p style={{ color: 'var(--text-main)', fontWeight: 500, letterSpacing: '0.05em' }}>Initializing Biometric Engine...</p>
                        </div>
                    )}
                </div>

                <div style={{ 
                    marginTop: '2.5rem', 
                    padding: '1.25rem', 
                    background: 'rgba(15, 23, 42, 0.4)', 
                    borderRadius: '1rem', 
                    color: searching ? '#10b981' : 'var(--text-muted)', 
                    fontWeight: 500, 
                    border: '1px solid var(--border)',
                    maxWidth: '400px',
                    margin: '2.5rem auto 0 auto',
                    fontSize: '0.95rem',
                    transition: 'all 0.3s'
                }}>
                    {status}
                </div>

                <div style={{ marginTop: '2.5rem' }}>
                    <button onClick={() => navigate('/login')} className="btn-secondary" style={{ padding: '0.85rem 2rem', fontSize: '0.95rem' }}>
                        Use Password Instead
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FaceLogin;
