import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Coins, X, Menu } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import renovareLogo from '@/assets/renovare-logo.png';

const NOTIFICATIONS = [
    { id: 1, text: 'Priya S. wants to swap your item!', time: '2m ago', unread: true },
    { id: 2, text: 'Your Boho Dress listing got 12 views', time: '1h ago', unread: true },
    { id: 3, text: 'Eco badge unlocked: 10,800L saved!', time: '3h ago', unread: true },
];

export default function Navbar() {
    const { user, creditsAnimation, lastCreditsDelta, notifications } = useApp();
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showFloat, setShowFloat] = useState(false);
    const [floatingKey, setFloatingKey] = useState(0);

    useEffect(() => {
        if (creditsAnimation === 0) return;
        setFloatingKey(k => k + 1);
        setShowFloat(true);
        const t = setTimeout(() => setShowFloat(false), 1200);
        return () => clearTimeout(t);
    }, [creditsAnimation]);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-border shadow-sm flex items-center px-4 md:px-6 gap-4">
            {/* Logo */}
            <button onClick={() => navigate('/')} className="flex-shrink-0">
                <img src={renovareLogo} alt="RENOVARE" className="h-7 object-contain" />
            </button>

            {/* Thin gold divider line accent */}
            <div className="hidden md:block h-6 w-px bg-gradient-to-b from-transparent via-gold to-transparent mx-1 opacity-50" />

            <div className="flex items-center gap-3 ml-auto">
                {/* Credits Badge */}
                <div className="relative">
                    <AnimatePresence>
                        {showFloat && (
                            <motion.span
                                key={floatingKey}
                                className={`absolute -top-7 left-1/2 -translate-x-1/2 text-sm font-bold font-accent ${lastCreditsDelta > 0 ? 'text-gold' : 'text-primary'}`}
                                initial={{ opacity: 1, y: 0 }}
                                animate={{ opacity: 0, y: -16 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1 }}
                            >
                                {lastCreditsDelta > 0 ? `+${lastCreditsDelta}` : lastCreditsDelta}
                            </motion.span>
                        )}
                    </AnimatePresence>
                    <motion.div
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-gold-light border border-gold/40 rounded-full cursor-pointer hover:bg-gold/10 transition-colors"
                        animate={creditsAnimation > 0 ? { scale: [1, 1.1, 1] } : {}}
                        transition={{ duration: 0.4 }}
                        onClick={() => navigate('/wallet')}
                    >
                        <Coins size={14} className="text-gold" />
                        <motion.span
                            key={user.credits}
                            className="text-gold-dark font-bold font-body text-sm"
                            initial={{ scale: 1.3 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            {user.credits}
                        </motion.span>
                        <span className="text-gold-dark/70 text-xs hidden sm:inline font-body">Credits</span>
                    </motion.div>
                </div>

                {/* Notifications */}
                <div className="relative">
                    <button
                        onClick={() => setShowNotifications(v => !v)}
                        className="relative p-2 hover:bg-muted rounded-full transition-colors"
                    >
                        <Bell size={18} className="text-foreground/70" />
                        {notifications > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
                        )}
                    </button>

                    <AnimatePresence>
                        {showNotifications && (
                            <motion.div
                                className="absolute right-0 top-11 w-80 bg-white border border-border rounded-xl shadow-xl overflow-hidden z-50"
                                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                                transition={{ duration: 0.15 }}
                            >
                                <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary">
                                    <p className="text-foreground font-heading font-bold text-sm tracking-wide">Notifications</p>
                                    <button onClick={() => setShowNotifications(false)}>
                                        <X size={14} className="text-muted-foreground" />
                                    </button>
                                </div>
                                {NOTIFICATIONS.map(n => (
                                    <div key={n.id} className={`px-4 py-3 border-b border-border hover:bg-secondary cursor-pointer ${n.unread ? 'bg-gold-light/30' : ''}`}>
                                        <p className="text-foreground text-xs leading-relaxed font-body">{n.text}</p>
                                        <p className="text-muted-foreground text-[10px] mt-1">{n.time}</p>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Avatar */}
                <button
                    onClick={() => navigate('/profile')}
                    className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-border hover:ring-gold/50 transition-all"
                >
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </button>
            </div>
        </header>
    );
}
