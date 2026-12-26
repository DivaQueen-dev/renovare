import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RefreshCw, Clock, Tag, ArrowRight, Sparkles, Leaf, Droplets, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import PageWrapper from '@/components/layout/PageWrapper';
import ItemCard from '@/components/items/ItemCard';
import ItemGrid from '@/components/items/ItemGrid';

const ETHNIC_IDS = [2, 5, 10];

export default function Home() {
    const { items, user, setActiveMode } = useApp();
    const navigate = useNavigate();

    const swapItems = items.filter(i => i.mode === 'swap');
    const rentItems = items.filter(i => i.mode === 'rent');
    const sellItems = items.filter(i => i.mode === 'sell');
    const feedItems = items.slice(0, 6);
    const ethnicItems = items.filter(i => ETHNIC_IDS.includes(i.id));

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <Sidebar />
            <main className="pt-16 lg:pl-60">
                <PageWrapper>
                    <div className="p-6 max-w-5xl mx-auto">

                        {/* Greeting */}
                        <div className="mb-8 pb-6 border-b border-border">
                            <p className="font-body text-xs uppercase tracking-widest text-gold font-semibold mb-1">Welcome back</p>
                            <h1 className="font-display text-3xl font-bold text-foreground">
                                Hello, <span className="text-primary italic">{user.name.split(' ')[0]}</span>
                            </h1>
                        </div>

                        {/* Mode Selector */}
                        <section className="mb-10">
                            <h2 className="font-heading text-lg font-bold text-foreground mb-4">What would you like to do?</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {[
                                    { mode: 'swap' as const, icon: RefreshCw, title: 'SWAP', subtitle: 'Trade with Credits — zero money', count: swapItems.length, color: 'text-primary', border: 'border-primary/25', hover: 'hover:border-primary/50', path: '/swap' },
                                    { mode: 'rent' as const, icon: Clock, title: 'RENT', subtitle: 'Borrow for ₹50–500/day', count: rentItems.length, color: 'text-foreground', border: 'border-border', hover: 'hover:border-foreground/30', path: '/rent' },
                                    { mode: 'sell' as const, icon: Tag, title: 'SELL', subtitle: 'Earn from your closet', count: sellItems.length, color: 'text-gold-dark', border: 'border-gold/25', hover: 'hover:border-gold/50', path: '/sell' },
                                ].map(({ mode, icon: Icon, title, subtitle, count, color, border, hover, path }, i) => (
                                    <motion.div
                                        key={title}
                                        className={`bg-white border ${border} ${hover} rounded-xl p-5 cursor-pointer transition-all hover:shadow-md`}
                                        whileHover={{ y: -2 }}
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        onClick={() => { setActiveMode(mode); navigate(path); }}
                                    >
                                        <div className="flex items-end justify-between mb-4">
                                            <Icon size={22} className={color} strokeWidth={1.5} />
                                            <span className="text-[10px] font-semibold text-muted-foreground font-body bg-secondary px-2 py-0.5 rounded-sm">{count} items</span>
                                        </div>
                                        <h3 className={`font-display text-2xl font-bold ${color} mb-0.5`}>{title}</h3>
                                        <p className="text-muted-foreground text-xs font-body">{subtitle}</p>
                                        <div className={`flex items-center gap-1 mt-4 text-[11px] font-semibold ${color}`}>
                                            Explore now <ArrowRight size={11} />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>

                        {/* For You Feed */}
                        <section className="mb-10">
                            <div className="flex items-center gap-2 mb-5">
                                <h2 className="font-heading text-lg font-bold text-foreground">Picked for you</h2>
                                <span className="flex items-center gap-1 px-2 py-0.5 bg-gold-light border border-gold/30 text-gold-dark text-[10px] font-bold rounded-sm font-body">
                                    <Sparkles size={9} /> AI Matched
                                </span>
                            </div>
                            <ItemGrid>
                                {feedItems.map((item, i) => <ItemCard key={item.id} item={item} index={i} />)}
                            </ItemGrid>
                        </section>

                        {/* Occasion Wear */}
                        <section className="mb-10">
                            <div className="mb-5">
                                <p className="font-body text-xs uppercase tracking-widest text-gold font-semibold mb-0.5">Rent — Don't Buy</p>
                                <h2 className="font-heading text-lg font-bold text-foreground">Occasion Wear</h2>
                            </div>
                            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                {ethnicItems.map((item, i) => (
                                    <motion.div
                                        key={item.id}
                                        className="flex-shrink-0 w-48 bg-white border border-border rounded-xl overflow-hidden cursor-pointer hover:border-gold/40 hover:shadow-md transition-all"
                                        whileHover={{ y: -3 }}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        onClick={() => navigate(`/item/${item.id}`)}
                                    >
                                        <div className="aspect-[3/4] overflow-hidden bg-secondary">
                                            <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                                        </div>
                                        <div className="p-3 border-t border-border/60">
                                            <p className="font-heading font-bold text-foreground text-xs truncate">{item.title}</p>
                                            <p className="font-accent text-foreground font-semibold text-sm mt-0.5">₹{item.rentPrice}/day</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>

                        {/* Impact Ticker */}
                        <div className="bg-foreground text-white rounded-xl overflow-hidden py-3">
                            <motion.div
                                className="flex gap-12 whitespace-nowrap text-sm font-body"
                                animate={{ x: [0, -900] }}
                                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                            >
                                {[...Array(3)].map((_, r) => (
                                    <span key={r} className="flex items-center gap-6 text-white/80">
                                        <span className="flex items-center gap-2"><Droplets size={13} className="text-gold" /> Your campus saved 48,600 litres of water this month</span>
                                        <span className="text-gold/60">·</span>
                                        <span className="flex items-center gap-2"><Zap size={13} className="text-gold" /> 54 swaps completed this week</span>
                                        <span className="text-gold/60">·</span>
                                        <span className="flex items-center gap-2"><Leaf size={13} className="text-gold" /> 3 campuses active on RENOVARE</span>
                                        <span className="text-gold/60">·</span>
                                    </span>
                                ))}
                            </motion.div>
                        </div>

                    </div>
                </PageWrapper>
            </main>
        </div>
    );
}
