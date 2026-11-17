import React, { useState, useEffect } from 'react';
import { Home, Users, Settings, Brain, Bell, LogOut, Lock, Sparkles, User, LogIn } from 'lucide-react';
import { subscribeToPush, checkPushStatus, sendTestPush } from '../utils/push';

const NavBar = ({ onViewChange, currentView, onLogout, isAuthenticated, userName, userRole }) => {
    const [pushEnabled, setPushEnabled] = useState(false);
    const [loadingPush, setLoadingPush] = useState(false);

    useEffect(() => {
        const initPushStatus = async () => {
            const active = await checkPushStatus();
            setPushEnabled(active);
        };
        initPushStatus();
    }, []);

    const handlePushEnable = async () => {
        if (loadingPush) return;
        setLoadingPush(true);
        try {
            if (pushEnabled) {
                const shouldTest = window.confirm("Notifications are active! Would you like to trigger a test push notification to this browser now?");
                if (shouldTest) {
                    await sendTestPush();
                    alert("Test notification dispatched! Check your notifications. 🔔");
                }
            } else {
                const success = await subscribeToPush();
                if (success) {
                    setPushEnabled(true);
                    alert("Notifications Enabled! 🔔 You will receive reminders for scheduled items.");
                    try {
                        await sendTestPush();
                    } catch {
                        // ignore test push dispatch error
                    }
                } else {
                    alert("Could not enable notifications. Please verify notification permissions in your browser.");
                }
            }
        } catch (err) {
            console.error("Push notification action failed:", err);
            alert("Error managing notifications: " + (err.message || "Unknown error"));
        } finally {
            setLoadingPush(false);
        }
    };

    return (
        <>
            <div className="topnav">
                <div className="nav-brand" onClick={() => onViewChange('landing')} style={{ cursor: 'pointer' }}>
                    <Brain size={28} color="#a78bfa" />
                    <span className="brand-text">Masthishq</span>
                </div>

                <div className="nav-links">
                    <div 
                        className={`nav-item ${currentView === 'landing' ? 'active' : ''}`} 
                        onClick={() => onViewChange('landing')}
                    >
                        <Home size={18} />
                        <span>Home</span>
                    </div>

                    {/* Authenticated Nav Items */}
                    {isAuthenticated ? (
                        <>
                            <div 
                                className={`nav-item ${currentView === 'patient' ? 'active' : ''}`} 
                                onClick={() => onViewChange('patient')}
                            >
                                <Users size={18} />
                                <span>Assistant</span>
                            </div>

                            <div 
                                className={`nav-item ${currentView === 'quiz' ? 'active' : ''}`} 
                                onClick={() => onViewChange('quiz')}
                            >
                                <Brain size={18} />
                                <span>Memory Quiz</span>
                            </div>

                            {userRole === 'caregiver' ? (
                                <div 
                                    className={`nav-item ${currentView === 'caregiver' ? 'active' : ''}`} 
                                    onClick={() => onViewChange('caregiver')}
                                >
                                    <Settings size={18} />
                                    <span>Caregiver</span>
                                </div>
                            ) : (
                                <div 
                                    className={`nav-item ${currentView === 'onboarding' ? 'active' : ''}`} 
                                    onClick={() => onViewChange('onboarding')}
                                    title="View the Patient Guide & Onboarding Walkthrough"
                                >
                                    <Sparkles size={18} className="text-purple-300" />
                                    <span>Guide & Tour</span>
                                </div>
                            )}

                            <div 
                                className={`nav-item ${pushEnabled ? 'active' : ''}`} 
                                onClick={handlePushEnable} 
                                title={pushEnabled ? "Notifications Active (Click to test)" : "Click to Enable Reminders & Notifications"}
                            >
                                <Bell size={18} />
                                <span>{loadingPush ? '...' : (pushEnabled ? 'Alerts On' : 'Reminders')}</span>
                            </div>

                            {userName && (
                                <div className="user-badge" title={`Signed in as ${userName}`}>
                                    <User size={16} />
                                    <span className="user-badge-name">{userName}</span>
                                </div>
                            )}

                            <div className="nav-item logout-btn" onClick={onLogout} title="Log out of Masthishq">
                                <LogOut size={18} />
                                <span>Logout</span>
                            </div>
                        </>
                    ) : (
                        /* Unauthenticated Visitor Links */
                        <>
                            <div 
                                className="nav-item guest-nav-item" 
                                onClick={() => onViewChange('patient')}
                                title="Sign in or register to access the Assistant"
                            >
                                <Lock size={15} className="text-slate-500" />
                                <span>Assistant</span>
                            </div>

                            <div 
                                className="nav-item guest-nav-item" 
                                onClick={() => onViewChange('quiz')}
                                title="Sign in or register to access Memory Quiz"
                            >
                                <Lock size={15} className="text-slate-500" />
                                <span>Memory Quiz</span>
                            </div>

                            <div 
                                className="nav-item guest-nav-item" 
                                onClick={() => onViewChange('caregiver')}
                                title="Sign in or register to access Caregiver Dashboard"
                            >
                                <Lock size={15} className="text-slate-500" />
                                <span>Caregiver</span>
                            </div>

                            <div 
                                className={`nav-item btn-nav-auth ${currentView === 'login' ? 'active' : ''}`} 
                                onClick={() => onViewChange('login')}
                            >
                                <LogIn size={18} />
                                <span>Sign In / Register</span>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <style>{`
                .topnav {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 70px;
                    background: rgba(15, 23, 42, 0.92);
                    backdrop-filter: blur(14px);
                    border-bottom: 1px solid rgba(255,255,255,0.08);
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 32px;
                    z-index: 1000;
                    box-sizing: border-box;
                }
                .nav-brand {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    transition: transform 0.2s;
                }
                .nav-brand:hover {
                    transform: scale(1.02);
                }
                .brand-text {
                    font-size: 1.45rem;
                    font-weight: 800;
                    background: linear-gradient(90deg, #a78bfa, #60a5fa);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    letter-spacing: -0.5px;
                }
                
                .nav-links {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .nav-item {
                    display: flex;
                    align-items: center;
                    gap: 7px;
                    padding: 8px 15px;
                    border-radius: 20px;
                    cursor: pointer;
                    color: #94a3b8;
                    font-size: 0.92rem;
                    font-weight: 600;
                    transition: 0.2s;
                    user-select: none;
                }
                .nav-item:hover {
                    background: rgba(255,255,255,0.06);
                    color: white;
                }
                .nav-item.active {
                    background: linear-gradient(90deg, #7c3aed, #4f46e5);
                    color: white;
                    box-shadow: 0 4px 14px rgba(124, 58, 237, 0.35);
                }
                .guest-nav-item {
                    opacity: 0.85;
                }
                .btn-nav-auth {
                    background: linear-gradient(90deg, #8b5cf6, #3b82f6);
                    color: white;
                    font-weight: 700;
                    padding: 9px 18px;
                    border-radius: 20px;
                    box-shadow: 0 4px 14px rgba(139, 92, 246, 0.35);
                    transition: transform 0.2s, box-shadow 0.2s;
                }
                .btn-nav-auth:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 6px 18px rgba(139, 92, 246, 0.5);
                    color: white;
                }
                .user-badge {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    padding: 6px 14px;
                    background: rgba(255, 255, 255, 0.06);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    font-size: 0.85rem;
                    color: #e2e8f0;
                    font-weight: 600;
                }
                .user-badge-name {
                    max-width: 110px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .logout-btn {
                    color: #f87171;
                }
                .logout-btn:hover {
                    background: rgba(239, 68, 68, 0.15);
                    color: #fca5a5;
                }
                @media (max-width: 860px) {
                    .topnav { padding: 0 16px; }
                    .nav-item span { display: none; }
                    .btn-nav-auth span { display: inline; }
                }
            `}</style>
        </>
    );
};

export default NavBar;
