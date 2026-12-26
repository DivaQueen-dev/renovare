import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tag } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import PageWrapper from '@/components/layout/PageWrapper';
import ItemCard from '@/components/items/ItemCard';
import ItemGrid from '@/components/items/ItemGrid';
import FilterBar from '@/components/filters/FilterBar';

const CATEGORIES = ['Footwear', 'Tops & Sets', 'Bags', 'Accessories'];
const SORT_OPTIONS = ['Newest', 'Price: Low to High', 'Price: High to Low', 'Biggest Discount'];

export default function SellMode() {
    const { items } = useApp();
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('Newest');

    let sellItems = items.filter(i => i.mode === 'sell');
    if (category !== 'all') sellItems = sellItems.filter(i => i.category === category);
    if (sort === 'Price: Low to High') sellItems = [...sellItems].sort((a, b) => (a.sellPrice ?? 0) - (b.sellPrice ?? 0));
    if (sort === 'Price: High to Low') sellItems = [...sellItems].sort((a, b) => (b.sellPrice ?? 0) - (a.sellPrice ?? 0));
    if (sort === 'Biggest Discount') {
        sellItems = [...sellItems].sort((a, b) => {
            const dA = a.originalPrice ? ((a.originalPrice - (a.sellPrice ?? 0)) / a.originalPrice) : 0;
            const dB = b.originalPrice ? ((b.originalPrice - (b.sellPrice ?? 0)) / b.originalPrice) : 0;
            return dB - dA;
        });
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar /><Sidebar />
            <main className="pt-16 lg:pl-60">
                <PageWrapper>
                    <div className="p-6 max-w-5xl mx-auto">
                        <div className="mb-6 pb-5 border-b border-border">
                            <p className="font-body text-xs uppercase tracking-widest text-gold font-semibold mb-1">Pre-loved, Verified</p>
                            <h1 className="font-display text-3xl font-bold text-foreground">Sell Mode</h1>
                        </div>
                        <motion.div className="border border-gold/30 bg-gold-light/40 rounded-xl p-5 mb-5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                            <p className="font-heading font-bold text-foreground text-base">Authentic. Verified. Sustainable.</p>
                            <p className="font-body text-muted-foreground text-sm mt-1">Every seller is a verified campus student. Average discount: <strong className="text-gold-dark">65% off retail</strong>.</p>
                        </motion.div>
                        <div className="bg-white border border-border rounded-xl p-4 mb-5">
                            <FilterBar categories={CATEGORIES} activeCategory={category} onCategoryChange={setCategory} sortOptions={SORT_OPTIONS} activeSort={sort} onSortChange={setSort} />
                        </div>
                        {sellItems.length === 0
                            ? <div className="text-center py-16 text-muted-foreground"><Tag size={36} className="mx-auto mb-3 opacity-20" /><p className="font-heading font-bold">No items for sale</p></div>
                            : <ItemGrid>{sellItems.map((item, i) => <ItemCard key={item.id} item={item} index={i} />)}</ItemGrid>
                        }
                    </div>
                </PageWrapper>
            </main>
        </div>
    );
}
