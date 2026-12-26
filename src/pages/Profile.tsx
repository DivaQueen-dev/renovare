import { motion } from 'framer-motion';
import { BadgeCheck, Droplets, Leaf, Recycle, Coins, Lock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import PageWrapper from '@/components/layout/PageWrapper';

const BADGES = [
  { id: 1, name: 'First Swap', icon: '🥇', unlocked: true },
  { id: 2, name: 'Eco Warrior', icon: '🌱', unlocked: true },
  { id: 3, name: 'Lister', icon: '📋', unlocked: true },
  { id: 4, name: 'Campus Champion', icon: '🏆', unlocked: false, hint: '50 swaps needed' },
  { id: 5, name: 'Ethnic Hero', icon: '🧣', unlocked: false, hint: 'List 3 ethnic items' },
  { id: 6, name: 'Referral King', icon: '👑', unlocked: false, hint: 'Refer 5 students' },
];

const MY_LISTINGS = [
  { id: 1, title: 'Off-White Linen Co-ord Set', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400', status: 'Active' },
  { id: 7, title: 'Boho Printed Maxi Dress', image: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=400', status: 'Swap Requested' },
];

const STATS = [
  { label: 'Water Saved', value: '10,800L', key: 'waterSaved', Icon: Droplets, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100' },
  { label: 'CO₂ Prevented', value: '12 kg', key: 'co2Prevented', Icon: Leaf, color: 'text-green-700', bg: 'bg-green-50 border-green-100' },
  { label: 'Garments', value: '4 items', key: 'garmentsCirculated', Icon: Recycle, color: 'text-purple-600', bg: 'bg-purple-50 border-purple-100' },
  { label: 'Savings', value: '₹2,800', key: 'savings', Icon: Coins, color: 'text-gold-dark', bg: 'bg-gold-light/60 border-gold/20' },
];

export default function Profile() {
  const { user } = useApp();
  const xpPct = Math.round((user.xp / 500) * 100);

  return (
    <div className="min-h-screen bg-background">
      <Navbar /><Sidebar />
      <main className="pt-16 lg:pl-60">
        <PageWrapper>
          <div className="p-6 max-w-4xl mx-auto">
            {/* Profile Card */}
            <motion.div
              className="bg-white border border-border rounded-xl p-6 mb-6 relative overflow-hidden"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full object-cover border-2 border-border" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="font-display text-2xl font-bold text-foreground">{user.name}</h1>
                    {user.verified && <BadgeCheck size={18} className="text-blue-500" />}
                  </div>
                  <p className="text-muted-foreground text-sm font-body mb-2">{user.college}</p>
                  <span className="inline-block px-3 py-1 bg-gold-light border border-gold/30 text-gold-dark text-xs font-bold rounded-sm font-body">{user.level}</span>
                </div>
                <div className="flex gap-6 flex-shrink-0">
                  {[['Listed', user.itemsListed], ['Swapped', user.swapsCompleted], ['Credits', user.credits]].map(([label, val]) => (
                    <div key={label as string} className="text-center">
                      <p className="font-display text-2xl font-bold text-foreground">{val}</p>
                      <p className="text-muted-foreground text-xs font-body">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5">
                <div className="flex justify-between text-xs font-body text-muted-foreground mb-1.5">
                  <span>{user.xp} XP earned</span><span>500 XP → Campus Champion</span>
                </div>
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <motion.div className="h-full bg-primary rounded-full" initial={{ width: 0 }} animate={{ width: `${xpPct}%` }} transition={{ duration: 1, delay: 0.3 }} />
                </div>
              </div>
            </motion.div>

            {/* Impact Stats */}
            <div className="mb-6 pb-4 border-b border-border">
              <p className="font-body text-xs uppercase tracking-widest text-gold font-semibold mb-1">Environmental Contribution</p>
              <h2 className="font-heading text-lg font-bold text-foreground">Your Impact</h2>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {STATS.map(({ label, value, Icon, color, bg }, i) => (
                <motion.div key={label} className={`${bg} border rounded-xl p-5`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                  <Icon size={22} className={`${color} mb-2`} />
                  <p className="font-display text-2xl font-bold text-foreground">{value}</p>
                  <p className="text-muted-foreground text-xs font-body mt-0.5 uppercase tracking-wider">{label}</p>
                </motion.div>
              ))}
            </div>

            {/* Listings */}
            <h2 className="font-heading font-bold text-foreground mb-4">My Listings</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {MY_LISTINGS.map(({ id, title, image, status }, i) => (
                <motion.div key={id} className="bg-white border border-border rounded-xl overflow-hidden hover:border-gold/40 hover:shadow-md transition-all" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}>
                  <div className="aspect-[4/3] overflow-hidden bg-secondary"><img src={image} alt={title} className="w-full h-full object-cover" loading="lazy" /></div>
                  <div className="p-3 border-t border-border/60">
                    <p className="font-heading text-foreground font-bold text-xs truncate">{title}</p>
                    <span className={`inline-block mt-1 px-2 py-0.5 rounded-sm text-[10px] font-bold font-body border ${status === 'Active' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gold-light border-gold/30 text-gold-dark'}`}>
                      {status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Badges */}
            <h2 className="font-heading font-bold text-foreground mb-4">Badges Earned</h2>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {BADGES.map(({ id, name, icon, unlocked, hint }, i) => (
                <motion.div
                  key={id}
                  className={`flex flex-col items-center p-4 rounded-xl border text-center transition-all ${unlocked ? 'bg-white border-gold/30 hover:border-gold/60 hover:shadow-sm' : 'bg-secondary border-border'}`}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07, type: 'spring' }}
                  title={!unlocked ? hint : name}
                >
                  <span className={`text-2xl mb-1 ${!unlocked ? 'grayscale opacity-30' : ''}`}>{icon}</span>
                  {!unlocked && <Lock size={9} className="text-muted-foreground mb-1" />}
                  <p className={`text-[10px] font-bold font-body ${unlocked ? 'text-foreground' : 'text-muted-foreground'}`}>{name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </PageWrapper>
      </main>
    </div>
  );
}
