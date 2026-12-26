import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import PageWrapper from '@/components/layout/PageWrapper';
import ItemCard from '@/components/items/ItemCard';
import ItemGrid from '@/components/items/ItemGrid';
import FilterBar from '@/components/filters/FilterBar';

const CATEGORIES = ['Ethnic Wear', 'Outerwear', 'Dresses', 'Tops & Sets', 'Accessories'];
const SORT_OPTIONS = ['Newest', 'Price: Low to High', 'Price: High to Low'];
const DURATIONS = ['Any Duration', '3 days', '5 days', '7 days'];

export default function RentMode() {
  const { items } = useApp();
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('Newest');
  const [duration, setDuration] = useState('Any Duration');

  let rentItems = items.filter(i => i.mode === 'rent');
  if (category !== 'all') rentItems = rentItems.filter(i => i.category === category);
  if (sort === 'Price: Low to High') rentItems = [...rentItems].sort((a, b) => (a.rentPrice ?? 0) - (b.rentPrice ?? 0));
  if (sort === 'Price: High to Low') rentItems = [...rentItems].sort((a, b) => (b.rentPrice ?? 0) - (a.rentPrice ?? 0));
  const maxSaving = Math.max(...rentItems.filter(i => i.originalPrice && i.rentPrice).map(i => (i.originalPrice ?? 0) - (i.rentPrice ?? 0)));

  return (
    <div className="min-h-screen bg-background">
      <Navbar /><Sidebar />
      <main className="pt-16 lg:pl-60">
        <PageWrapper>
          <div className="p-6 max-w-5xl mx-auto">
            <div className="mb-6 pb-5 border-b border-border">
              <p className="font-body text-xs uppercase tracking-widest text-gold font-semibold mb-1">Borrow, Don't Buy</p>
              <h1 className="font-display text-3xl font-bold text-foreground">Rent Mode</h1>
            </div>
            <motion.div className="bg-foreground text-white rounded-xl p-5 mb-5 flex items-center gap-4" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center flex-shrink-0">
                <Clock size={20} className="text-gold" />
              </div>
              <div>
                <p className="font-heading text-lg font-bold">Need a lehenga for one night?</p>
                <p className="text-white/60 font-body text-sm mt-0.5">Save up to <span className="font-bold text-gold">₹{maxSaving.toLocaleString()}</span> compared to buying retail.</p>
              </div>
            </motion.div>
            <div className="bg-white border border-border rounded-xl p-4 mb-5">
              <FilterBar categories={CATEGORIES} activeCategory={category} onCategoryChange={setCategory}
                sortOptions={SORT_OPTIONS} activeSort={sort} onSortChange={setSort}
                extra={<div className="flex gap-2">{DURATIONS.map(d => (
                  <button key={d} onClick={() => setDuration(d)}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-sm text-xs font-semibold font-body border transition-all ${duration === d ? 'bg-foreground text-white border-foreground' : 'bg-white text-muted-foreground border-border'}`}>{d}
                  </button>))}</div>}
              />
            </div>
            {rentItems.length === 0
              ? <div className="text-center py-16 text-muted-foreground"><Clock size={36} className="mx-auto mb-3 opacity-20" /><p className="font-heading font-bold">No rental items found</p></div>
              : <ItemGrid>{rentItems.map((item, i) => <ItemCard key={item.id} item={item} index={i} />)}</ItemGrid>
            }
          </div>
        </PageWrapper>
      </main>
    </div>
  );
}
