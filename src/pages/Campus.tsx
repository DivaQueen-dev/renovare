import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Leaf, Droplets, ArrowLeftRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import PageWrapper from '@/components/layout/PageWrapper';
import ItemCard from '@/components/items/ItemCard';
import ItemGrid from '@/components/items/ItemGrid';

const LB_WATER = [
    { rank: 1, campus: 'BITS Pilani Goa', value: '48,600 L', mine: false },
    { rank: 2, campus: 'Manipal Institute of Tech.', value: '37,800 L', mine: true },
    { rank: 3, campus: 'Christ University', value: '29,700 L', mine: false },
    { rank: 4, campus: 'Amity University Noida', value: '18,900 L', mine: false },
    { rank: 5, campus: 'DU — Miranda House', value: '16,200 L', mine: false },
];
const LB_SWAPS = [
    { rank: 1, campus: 'BITS Pilani Goa', value: '18 swaps', mine: false },
    { rank: 2, campus: 'Manipal Institute of Tech.', value: '14 swaps', mine: true },
    { rank: 3, campus: 'Christ University', value: '11 swaps', mine: false },
    { rank: 4, campus: 'Amity University Noida', value: '7 swaps', mine: false },
    { rank: 5, campus: 'DU — Miranda House', value: '6 swaps', mine: false },
];
const LB_LISTED = [
    { rank: 1, campus: 'Manipal Institute of Tech.', value: '32 items', mine: true },
    { rank: 2, campus: 'BITS Pilani Goa', value: '28 items', mine: false },
    { rank: 3, campus: 'Amity University Noida', value: '21 items', mine: false },
    { rank: 4, campus: 'Christ University', value: '19 items', mine: false },
    { rank: 5, campus: 'DU — Miranda House', value: '14 items', mine: false },
];

const TABS = [
    { label: 'Water', icon: Droplets, data: LB_WATER },
    { label: 'Swaps', icon: ArrowLeftRight, data: LB_SWAPS },
    { label: 'Items', icon: Trophy, data: LB_LISTED },
];
const RANK_ICONS = ['🥇', '🥈', '🥉'];

export default function Campus() {
    const { items } = useApp();
    const [tab, setTab] = useState(0);

    const myCampusItems = items.filter(i => i.campus.includes('Manipal'));
    const otherCampuses = [...new Set(items.filter(i => !i.campus.includes('Manipal')).map(i => i.campus))];
    const activeData = TABS[tab].data;

    return (
        <div className="min-h-screen bg-background">
            <Navbar /><Sidebar />
            <main className="pt-16 lg:pl-60">
                <PageWrapper>
                    <div className="p-6 max-w-6xl mx-auto">
                        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
                            {/* Left */}
                            <div>
                                <div className="mb-6 pb-5 border-b border-border">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <p className="font-body text-xs uppercase tracking-widest text-gold font-semibold">Your Campus</p>
                                        <span className="px-2 py-0.5 bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-bold rounded-sm font-body">Verified</span>
                                    </div>
                                    <h1 className="font-display text-2xl font-bold text-foreground">Manipal Institute of Technology</h1>
                                </div>

                                <motion.div className="border border-renovare-green/30 bg-green-50 rounded-xl p-4 mb-6 flex items-center gap-3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                                    <Leaf size={20} className="text-renovare-green flex-shrink-0" />
                                    <p className="font-body text-sm text-green-900">
                                        <strong>Manipal MIT</strong> has saved <strong>37,800 litres</strong> of water via <strong>14 completed swaps</strong> this semester.
                                    </p>
                                </motion.div>

                                {myCampusItems.length > 0
                                    ? <ItemGrid>{myCampusItems.map((item, i) => <ItemCard key={item.id} item={item} index={i} />)}</ItemGrid>
                                    : <div className="text-center py-8 bg-white border border-border rounded-xl text-muted-foreground font-body">No items from your campus yet. Be the first!</div>
                                }

                                {/* Nearby */}
                                <div className="mt-10">
                                    <div className="mb-5 pb-4 border-b border-border">
                                        <p className="font-body text-xs uppercase tracking-widest text-gold font-semibold mb-0.5">Discover</p>
                                        <h2 className="font-heading text-lg font-bold text-foreground">Nearby Campuses</h2>
                                    </div>
                                    {otherCampuses.slice(0, 3).map(campus => {
                                        const campusItems = items.filter(i => i.campus === campus);
                                        if (!campusItems.length) return null;
                                        return (
                                            <div key={campus} className="mb-8">
                                                <p className="font-heading font-bold text-foreground text-sm mb-3">{campus}</p>
                                                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                                                    {campusItems.map((item, i) => (
                                                        <div key={item.id} className="flex-shrink-0 w-52">
                                                            <ItemCard item={item} index={i} />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Right: Leaderboard */}
                            <div className="lg:sticky lg:top-24 self-start">
                                <div className="bg-white border border-border rounded-xl overflow-hidden">
                                    {/* Gold header */}
                                    <div className="bg-foreground p-4 border-b border-border">
                                        <div className="flex items-center gap-2">
                                            <Trophy size={18} className="text-gold" />
                                            <p className="font-heading font-bold text-white">Campus Leaderboard</p>
                                        </div>
                                    </div>

                                    <div className="p-4">
                                        <div className="flex border border-border rounded-lg p-0.5 mb-4">
                                            {TABS.map(({ label }, i) => (
                                                <button
                                                    key={label}
                                                    onClick={() => setTab(i)}
                                                    className={`flex-1 py-1.5 rounded-md text-xs font-semibold font-body transition-all ${tab === i ? 'bg-foreground text-white' : 'text-muted-foreground hover:text-foreground'}`}
                                                >
                                                    {label}
                                                </button>
                                            ))}
                                        </div>

                                        <div className="space-y-2">
                                            {activeData.map(({ rank, campus, value, mine }, i) => (
                                                <motion.div
                                                    key={campus}
                                                    className={`flex items-center gap-3 p-3 rounded-lg border ${mine ? 'border-primary/30 bg-primary/4' : 'border-border bg-secondary/40'}`}
                                                    initial={{ opacity: 0, x: 8 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: i * 0.07 }}
                                                >
                                                    <span className="text-base w-6 text-center flex-shrink-0">
                                                        {rank <= 3 ? RANK_ICONS[rank - 1] : <span className="text-muted-foreground text-sm font-bold">{rank}</span>}
                                                    </span>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-body font-semibold text-foreground text-xs truncate">{campus}</p>
                                                        {mine && <span className="text-[10px] font-bold text-primary font-body">Your Campus</span>}
                                                    </div>
                                                    <span className="text-xs font-bold font-accent text-muted-foreground flex-shrink-0">{value}</span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </PageWrapper>
            </main>
        </div>
    );
}
