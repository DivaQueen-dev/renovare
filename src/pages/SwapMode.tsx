import { useState } from 'react';
import { motion } from 'framer-motion';
import { Coins, Info } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import PageWrapper from '@/components/layout/PageWrapper';
import ItemCard from '@/components/items/ItemCard';
import ItemGrid from '@/components/items/ItemGrid';
import FilterBar from '@/components/filters/FilterBar';

const CATEGORIES = ['Tops & Sets', 'Ethnic Wear', 'Dresses', 'Outerwear', 'Bottoms', 'Accessories'];
const SORT_OPTIONS = ['Newest', 'Credits: Low to High', 'Credits: High to Low', 'Most Popular'];

export default function SwapMode() {
  const { items } = useApp();
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('Newest');
  const [campusFilter, setCampusFilter] = useState<'all' | 'mine'>('all');

  let swapItems = items.filter(i => i.mode === 'swap');
  if (campusFilter === 'mine') swapItems = swapItems.filter(i => i.campus.includes('Manipal'));
  if (category !== 'all') swapItems = swapItems.filter(i => i.category === category);
  if (sort === 'Credits: Low to High') swapItems = [...swapItems].sort((a, b) => (a.credits ?? 0) - (b.credits ?? 0));
  if (sort === 'Credits: High to Low') swapItems = [...swapItems].sort((a, b) => (b.credits ?? 0) - (a.credits ?? 0));

  return (
    <div className="min-h-screen bg-background">
      <Navbar /><Sidebar />
      <main className="pt-16 lg:pl-60">
        <PageWrapper>
          <div className="p-6 max-w-5xl mx-auto">
            <div className="mb-6 pb-5 border-b border-border">
              <p className="font-body text-xs uppercase tracking-widest text-gold font-semibold mb-1">Zero Money Exchange</p>
              <h1 className="font-display text-3xl font-bold text-foreground">Swap Mode</h1>
            </div>
            <motion.div className="bg-gold-light border border-gold/30 rounded-xl p-4 mb-5 flex gap-3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <Info size={16} className="text-gold-dark flex-shrink-0 mt-0.5" />
              <p className="font-body text-sm text-gold-dark">List any item → Earn 10 Credits → Spend Credits to claim what you love. <strong>No money, ever.</strong></p>
            </motion.div>
            <div className="bg-white border border-border rounded-xl p-4 mb-5">
              <FilterBar categories={CATEGORIES} activeCategory={category} onCategoryChange={setCategory}
                sortOptions={SORT_OPTIONS} activeSort={sort} onSortChange={setSort}
                extra={
                  <div className="flex gap-2">
                    {(['all', 'mine'] as const).map(v => (
                      <button key={v} onClick={() => setCampusFilter(v)}
                        className={`flex-shrink-0 px-3 py-1.5 rounded-sm text-xs font-semibold font-body border transition-all ${campusFilter === v ? 'bg-foreground text-white border-foreground' : 'bg-white text-muted-foreground border-border'}`}>
                        {v === 'all' ? 'All Campuses' : 'My Campus'}
                      </button>
                    ))}
                  </div>
                }
              />
            </div>
            {swapItems.length === 0
              ? <div className="text-center py-16 text-muted-foreground"><Coins size={36} className="mx-auto mb-3 opacity-20" /><p className="font-heading font-bold">No items found</p></div>
              : <ItemGrid>{swapItems.map((item, i) => <ItemCard key={item.id} item={item} index={i} />)}</ItemGrid>
            }
          </div>
        </PageWrapper>
      </main>
    </div>
  );
}
