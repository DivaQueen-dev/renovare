import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { House, ArrowLeftRight, Clock, Tag, PlusCircle, Wallet, Trophy, User, X, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const NAV_ITEMS = [
    { icon: House, label: 'Home', path: '/home' },
    { icon: ArrowLeftRight, label: 'Swap', path: '/swap', badge: true },
    { icon: Clock, label: 'Rent', path: '/rent' },
    { icon: Tag, label: 'Sell', path: '/sell' },
    { icon: PlusCircle, label: 'List an Item', path: '/list', highlight: true },
    { icon: Wallet, label: 'My Wallet', path: '/wallet' },
    { icon: Trophy, label: 'Campus Board', path: '/campus' },
    { icon: User, label: 'Profile', path: '/profile' },
];

function SidebarContent({ onClose }: { onClose?: () => void }) {
    const { items } = useApp();
    const swapCount = items.filter(i => i.mode === 'swap').length;

    return (
        <div className="flex flex-col h-full py-6 px-3">
            <nav className="flex flex-col gap-0.5 flex-1">
                {NAV_ITEMS.map(({ icon: Icon, label, path, badge, highlight }) => (
                    <NavLink
                        key={path}
                        to={path}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${highlight
                                ? isActive
                                    ? 'bg-primary text-white'
                                    : 'bg-primary/8 text-primary border border-primary/20 hover:bg-primary/12 font-semibold'
                                : isActive
                                    ? 'bg-secondary text-foreground font-semibold border-l-2 border-primary pl-[10px]'
                                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                            }`
                        }
                    >
                        <Icon size={17} className="flex-shrink-0" />
                        <span className="flex-1 font-body">{label}</span>
                        {badge && (
                            <span className="text-[10px] font-bold bg-primary text-white px-1.5 py-0.5 rounded-full">
                                {swapCount}
                            </span>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Gold ornament at bottom */}
            <div className="mt-auto pt-4">
                <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-3" />
                <p className="text-muted-foreground text-[10px] px-3 uppercase tracking-widest font-body">SDG 12 — Responsible</p>
                <p className="text-muted-foreground text-[10px] px-3">Consumption &amp; Production</p>
            </div>
        </div>
    );
}

export default function Sidebar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* Desktop */}
            <aside className="hidden lg:flex fixed left-0 top-16 bottom-0 w-60 bg-white border-r border-border z-40 flex-col">
                <SidebarContent />
            </aside>

            {/* Mobile drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            className="fixed inset-0 z-[70] bg-black/30 lg:hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                        />
                        <motion.aside
                            className="fixed left-0 top-0 bottom-0 w-64 bg-white z-[80] lg:hidden border-r border-border"
                            initial={{ x: -264 }}
                            animate={{ x: 0 }}
                            exit={{ x: -264 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                        >
                            <div className="flex items-center justify-between px-4 py-4 border-b border-border">
                                <span className="font-heading text-primary text-xl font-black">RENOVARE</span>
                                <button onClick={() => setMobileOpen(false)}>
                                    <X size={20} className="text-muted-foreground" />
                                </button>
                            </div>
                            <SidebarContent onClose={() => setMobileOpen(false)} />
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
