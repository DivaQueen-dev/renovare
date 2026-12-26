import { motion } from 'framer-motion';
import { Coins, ArrowUp, ArrowDown, TrendingUp } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import PageWrapper from '@/components/layout/PageWrapper';

const EARN_WAYS = [
    { action: 'List any item', credits: '+10 Credits' },
    { action: 'List ethnic/high-value item', credits: '+25 Credits' },
    { action: 'Complete a successful swap', credits: '+5 bonus' },
    { action: 'Refer a verified student', credits: '+15 Credits' },
];

const TRANSACTIONS = [
    { delta: +10, desc: 'Listed "Off-White Linen Co-ord Set"', time: '2 days ago' },
    { delta: +5, desc: 'Swap completed with Priya S.', time: '4 days ago' },
    { delta: -12, desc: 'Claimed "Ethnic Kurta — Block Print"', time: '5 days ago' },
    { delta: +10, desc: 'Listed "White Sneakers"', time: '1 week ago' },
    { delta: +15, desc: 'Referred Rohan K.', time: '1 week ago' },
    { delta: -8, desc: 'Claimed "Vintage Sunglasses"', time: '2 weeks ago' },
    { delta: +10, desc: 'Listed "Denim Jacket"', time: '2 weeks ago' },
    { delta: +5, desc: 'Swap completed with Neha R.', time: '3 weeks ago' },
];

export default function Wallet() {
    const { user } = useApp();
    const xpPct = Math.round((user.xp / 500) * 100);

    return (
        <div className="min-h-screen bg-background">
            <Navbar /><Sidebar />
            <main className="pt-16 lg:pl-60">
                <PageWrapper>
                    <div className="p-6 max-w-5xl mx-auto">
                        <div className="mb-6 pb-5 border-b border-border">
                            <p className="font-body text-xs uppercase tracking-widest text-gold font-semibold mb-1">Your Earnings</p>
                            <h1 className="font-display text-3xl font-bold text-foreground">Swap Credits Wallet</h1>
                        </div>

                        <div className="grid md:grid-cols-[380px_1fr] gap-6">
                            {/* Left */}
                            <div className="space-y-5">
                                {/* Balance Card */}
                                <motion.div
                                    className="bg-foreground text-white rounded-xl p-6 relative overflow-hidden"
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    {/* Gold ornament */}
                                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

                                    <p className="font-body text-xs uppercase tracking-widest text-white/50 mb-3">Your Balance</p>
                                    <div className="flex items-center gap-3 mb-2">
                                        <Coins size={28} className="text-gold" />
                                        <span className="font-display text-5xl font-bold text-gold">{user.credits}</span>
                                    </div>
                                    <p className="text-white/60 text-sm font-body mb-5">Swap Credits</p>
                                    <span className="inline-block px-3 py-1 bg-white/10 border border-white/20 text-gold text-xs font-bold rounded-sm font-body">
                                        {user.level}
                                    </span>
                                    <div className="mt-5">
                                        <div className="flex justify-between text-xs font-body mb-1.5 text-white/50">
                                            <span>{user.xp} XP</span>
                                            <span>500 XP → Campus Champion</span>
                                        </div>
                                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full bg-gold rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${xpPct}%` }}
                                                transition={{ duration: 1, delay: 0.3 }}
                                            />
                                        </div>
                                    </div>
                                </motion.div>

                                {/* How to Earn */}
                                <div className="bg-white border border-border rounded-xl p-5">
                                    <p className="font-heading font-bold text-foreground mb-4 flex items-center gap-2">
                                        <TrendingUp size={16} className="text-gold" /> How to Earn Credits
                                    </p>
                                    <div className="space-y-3">
                                        {EARN_WAYS.map(({ action, credits }) => (
                                            <div key={action} className="flex justify-between items-center text-sm py-2 border-b border-border/60 last:border-0">
                                                <span className="text-muted-foreground font-body">{action}</span>
                                                <span className="font-bold font-accent text-gold-dark">{credits}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-4 p-3 bg-gold-light/60 border border-gold/20 rounded-lg">
                                        <p className="text-gold-dark text-xs font-body">⏳ Credits expire after 6 months of inactivity.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Transactions */}
                            <div className="bg-white border border-border rounded-xl p-5">
                                <h2 className="font-heading font-bold text-foreground mb-5">Transaction History</h2>
                                <div className="space-y-0">
                                    {TRANSACTIONS.map((tx, i) => (
                                        <motion.div
                                            key={i}
                                            className="flex items-center gap-3 py-3.5 border-b border-border/60 last:border-0"
                                            initial={{ opacity: 0, x: 8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                        >
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${tx.delta > 0 ? 'bg-green-50 border border-green-200' : 'bg-primary/5 border border-primary/20'}`}>
                                                {tx.delta > 0
                                                    ? <ArrowUp size={13} className="text-renovare-green" />
                                                    : <ArrowDown size={13} className="text-primary" />}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-foreground text-sm font-body font-medium truncate">{tx.desc}</p>
                                                <p className="text-muted-foreground text-xs font-body">{tx.time}</p>
                                            </div>
                                            <span className={`font-bold font-accent text-sm flex-shrink-0 ${tx.delta > 0 ? 'text-renovare-green' : 'text-primary'}`}>
                                                {tx.delta > 0 ? `+${tx.delta}` : tx.delta}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </PageWrapper>
            </main>
        </div>
    );
}
