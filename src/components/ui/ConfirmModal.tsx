import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Home, Coins } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { RenovareItem } from '@/data/items';

interface ConfirmModalProps {
    item: RenovareItem;
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

const CONFETTI = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 300 - 150,
    y: Math.random() * -250 - 50,
    color: ['#C41E3A', '#B8860B', '#F5D680', '#fff'][i % 4],
    size: Math.random() * 7 + 4,
    rotate: Math.random() * 360,
}));

export default function ConfirmModal({ item, isOpen, onClose, onConfirm }: ConfirmModalProps) {
    const { user } = useApp();
    const cost = item.credits ?? 0;
    const remaining = user.credits - cost;
    const [meetup, setMeetup] = useState<'locker' | 'spot'>('locker');
    const [confirmed, setConfirmed] = useState(false);

    const handleConfirm = () => {
        setConfirmed(true);
        onConfirm();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[90] flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div className="absolute inset-0 bg-black/25 backdrop-blur-sm" onClick={onClose} />

                    <motion.div
                        className="relative bg-white border border-border rounded-xl w-full max-w-sm p-6 shadow-2xl z-10 overflow-hidden"
                        initial={{ scale: 0.92, opacity: 0, y: 16 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.92, opacity: 0, y: 16 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                    >
                        {/* Gold top ornament line */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

                        <AnimatePresence>
                            {confirmed && CONFETTI.map(c => (
                                <motion.div
                                    key={c.id}
                                    className="absolute top-1/2 left-1/2 rounded-sm pointer-events-none"
                                    style={{ width: c.size, height: c.size, backgroundColor: c.color }}
                                    initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                                    animate={{ x: c.x, y: c.y, opacity: 0, rotate: c.rotate }}
                                    transition={{ duration: 0.8, ease: 'easeOut' }}
                                />
                            ))}
                        </AnimatePresence>

                        <div className="flex items-center justify-between mb-5">
                            <h2 className="font-heading text-foreground font-bold text-lg">Confirm Swap</h2>
                            <button onClick={onClose} className="p-1 hover:bg-secondary rounded-lg transition-colors">
                                <X size={16} className="text-muted-foreground" />
                            </button>
                        </div>

                        <div className="bg-secondary rounded-lg p-3.5 mb-4 border border-border">
                            <p className="font-heading text-foreground text-sm font-bold">{item.title}</p>
                            <p className="text-muted-foreground text-xs mt-0.5 font-body">{item.campus}</p>
                        </div>

                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground font-body">You're spending</span>
                                <span className="font-bold font-accent text-gold-dark">{cost} Credits</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground font-body">Current balance</span>
                                <span className="text-foreground font-semibold font-accent">{user.credits} Credits</span>
                            </div>
                            <div className="flex justify-between text-sm border-t border-border pt-2">
                                <span className="text-muted-foreground font-body">After swap</span>
                                <span className={`font-bold font-accent ${remaining >= 0 ? 'text-renovare-green' : 'text-primary'}`}>
                                    {remaining} Credits
                                </span>
                            </div>
                        </div>

                        {remaining < 0 && (
                            <p className="text-primary text-xs mb-4 bg-primary/5 border border-primary/20 rounded-lg p-2.5 text-center font-body">
                                Insufficient credits for this swap.
                            </p>
                        )}

                        <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-2 font-body">Meetup Option</p>
                        <div className="grid grid-cols-2 gap-2 mb-5">
                            {(['locker', 'spot'] as const).map(opt => (
                                <button
                                    key={opt}
                                    onClick={() => setMeetup(opt)}
                                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-xs font-semibold font-body transition-all ${meetup === opt
                                            ? 'border-primary bg-primary/5 text-primary'
                                            : 'border-border text-muted-foreground hover:border-primary/30'
                                        }`}
                                >
                                    {opt === 'locker' ? <Home size={13} /> : <MapPin size={13} />}
                                    {opt === 'locker' ? 'Campus Locker' : 'Safe Spot'}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={handleConfirm}
                            disabled={remaining < 0}
                            className="w-full py-3 bg-primary text-white font-bold font-body rounded-lg hover:bg-renovare-red-hover transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Confirm Swap
                        </button>
                        <button
                            onClick={onClose}
                            className="w-full py-2 text-muted-foreground text-sm font-body font-medium mt-2 hover:text-foreground transition-colors"
                        >
                            Cancel
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
