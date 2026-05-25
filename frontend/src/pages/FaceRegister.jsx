import React, { useRef, useState, useEffect } from 'react';
import Webcam from 'react-webcam';
import * as faceapi from 'face-api.js';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { loadModels } from '../utils/faceApi';
import { Camera, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FaceRegister = () => {
    const webcamRef = useRef(null);
    const [modelsLoaded, setModelsLoaded] = useState(false);
    const [registering, setRegistering] = useState(false);
    const [status, setStatus] = useState('Loading models...');
    const [faceDetected, setFaceDetected] = useState(false);
    const navigate = useNavigate();
    const { user } = useAuth();

    useEffect(() => {
        let cleanupInterval = null;

        const init = async () => {
            const loaded = await loadModels(faceapi);
            if (loaded) {
                setModelsLoaded(true);
                setStatus('Models loaded. Please align your face.');
                cleanupInterval = startDetection();
            } else {
                setStatus('Failed to load models.');
            }
        };
        init();

        return () => {
            if (cleanupInterval) cleanupInterval();
        };
    }, []);

    const startDetection = () => {
        const interval = setInterval(async () => {
            if (webcamRef.current && webcamRef.current.video.readyState === 4) {
                const video = webcamRef.current.video;
                try {
                    const detection = await faceapi.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
                        .withFaceLandmarks()
                        .withFaceDescriptor();
                    
                    if (detection) {
                        setFaceDetected(true);
                        setStatus('Face detected! Ready to register.');
                    } else {
                        setFaceDetected(false);
                        setStatus('Align your face in the center.');
                    }
                } catch (err) {
                    console.error("Detection error:", err);
                }
            }
        }, 800);
        return () => clearInterval(interval);
    };

    const handleRegister = async () => {
        if (!webcamRef.current) return;
        
        setRegistering(true);
        setStatus('Capturing biometric data...');
        
        try {
            const video = webcamRef.current.video;
            const detection = await faceapi.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
                .withFaceLandmarks()
                .withFaceDescriptor();

            if (!detection) {
                setStatus('No face detected. Try again.');
                setRegistering(false);
                return;
            }

            const descriptorArray = Array.from(detection.descriptor);
            
            await api.post('/auth/register-face', { descriptor: descriptorArray });
            
            setStatus('Face registered successfully!');
            setTimeout(() => navigate('/dashboard'), 2000);
        } catch (err) {
            console.error(err);
            setStatus('Registration failed. Try again.');
            setRegistering(false);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 2rem', position: 'relative' }} className="animate-fade-in">
            <div className="blur-glow-1"></div>
            <div className="blur-glow-2"></div>

            <div className="glass-card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <h2 style={{ marginBottom: '0.75rem', fontSize: '2rem', background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700 }}>
                    Face Enrollment
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto 2.5rem auto', lineHeight: 1.6 }}>
                    Enrolling your facial profile allows for secure, passwordless authentication and automatic attendance marking.
                </p>

                <div className={`camera-container ${faceDetected ? 'camera-container-success' : 'camera-container-active'}`} style={{ 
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
                            <p style={{ color: 'var(--text-main)', fontWeight: 500, letterSpacing: '0.05em' }}>Loading Face AI Engines...</p>
                        </div>
                    )}
                    {faceDetected && (
                        <div style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'rgba(16, 185, 129, 0.9)', color: 'white', padding: '0.4rem 0.85rem', borderRadius: '1rem', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)', zIndex: 3 }}>
                            <CheckCircle2 size={16} /> Face Aligned
                        </div>
                    )}
                </div>

                <div style={{ 
                    marginTop: '2.5rem', 
                    padding: '1.25rem', 
                    background: 'rgba(15, 23, 42, 0.4)', 
                    borderRadius: '1rem', 
                    color: faceDetected ? '#10b981' : 'var(--text-muted)', 
                    fontWeight: 500, 
                    border: '1px solid var(--border)',
                    maxWidth: '400px',
                    margin: '2.5rem auto 0 auto',
                    fontSize: '0.95rem',
                    transition: 'all 0.3s'
                }}>
                    {status}
                </div>

                <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <button 
                        onClick={handleRegister} 
                        className="btn-primary" 
                        disabled={!modelsLoaded || !faceDetected || registering}
                        style={{ padding: '0.85rem 2.5rem', fontSize: '0.95rem' }}
                    >
                        {registering ? 'Processing descriptor...' : 'Capture & Register'}
                    </button>
                    <button onClick={() => navigate('/dashboard')} className="btn-secondary" style={{ padding: '0.85rem 1.75rem', fontSize: '0.95rem' }}>
                        Skip for now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FaceRegister;
