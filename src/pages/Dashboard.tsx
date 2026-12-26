import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getCurrentUser, getItemsByMode, getSwaps, getUserById, setCurrentUser } from '@/data/store';
import type { User, Item } from '@/data/dummyData';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Search, Bell, Plus, ArrowRightLeft, CalendarClock, BadgeDollarSign, ArrowRight, Star, LogOut, Home, ShoppingBag, User as UserIcon, Trophy, Droplets, Medal, Zap, Leaf } from 'lucide-react';
import renovareLogo from '@/assets/renovare-logo.png';

const badgeIcons: Record<string, React.ElementType> = { Medal, Zap, Flame: Star, Leaf, Crown: Trophy, Trophy };

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const u = getCurrentUser();
    if (!u) { navigate('/'); return; }
    setUser(u);
  }, [navigate]);

  if (!user) return null;

  const swapItems = getItemsByMode('swap');
  const rentItems = getItemsByMode('rent');
  const sellItems = getItemsByMode('sell');
  const trendingItems = [...swapItems, ...rentItems, ...sellItems].sort((a, b) => b.views - a.views).slice(0, 8);

  const leaderboard = [
    { username: 'rahul_styleking', swaps: 48, level: 5 },
    { username: 'priya_fashion', swaps: 35, level: 4 },
    { username: 'ananya_drip', swaps: 28, level: 4 },
  ];

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
          <button onClick={() => navigate('/')}><img src={renovareLogo} alt="RENOVARE" className="h-7 object-contain" /></button>
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input className="w-full h-9 pl-9 pr-4 rounded-lg border border-border bg-card text-sm font-body placeholder:text-muted-foreground focus:outline-none focus:border-primary" placeholder="Search fashion, accessories, brands..." />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-muted rounded-lg transition-colors">
              <Bell size={18} className="text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
            </button>
            <button onClick={() => navigate('/profile')} className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-heading text-xs font-bold">
              {user.avatar}
            </button>
            <Button size="sm" onClick={() => navigate('/swap')} className="hidden md:flex bg-primary text-primary-foreground font-heading text-xs hover:bg-renovare-red-hover">
              <Plus size={14} /> LIST ITEM
            </Button>
            <button onClick={handleLogout} className="p-2 hover:bg-muted rounded-lg transition-colors" title="Logout">
              <LogOut size={18} className="text-muted-foreground" />
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Welcome Banner */}
        <motion.div
          className="rounded-xl p-6 md:p-8 mb-8 text-primary-foreground relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, hsl(353 82% 50%), hsl(351 85% 42%))' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <h2 className="font-heading text-xl md:text-2xl font-bold mb-2">Welcome back, {user.name.split(' ')[0]}!</h2>
              <div className="flex items-center gap-2 mb-3">
                <span className="font-accent text-lg tracking-wider">Level {user.level}</span>
                <span className="font-body text-sm opacity-80">— {user.levelTitle}</span>
              </div>
              <div className="max-w-xs">
                <div className="flex justify-between text-xs font-body mb-1 opacity-80">
                  <span>XP Progress</span>
                  <span>{user.xp}/{user.xpMax} XP</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-white rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(user.xp / user.xpMax) * 100}%` }}
                    transition={{ duration: 1, delay: 0.3 }}
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-3 flex-wrap">
                {user.badges.filter(b => b.unlocked).map(b => (
                  <span key={b.id} className="inline-flex items-center gap-1 px-2 py-1 bg-white/15 rounded-full text-xs font-body">
                    {b.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white/15 rounded-lg px-4 py-3">
              <span className="font-accent text-2xl tracking-wider">{user.credits}</span>
              <span className="font-body text-sm opacity-80">Swap Credits</span>
            </div>
          </div>
        </motion.div>

        {/* Campus Impact */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: ArrowRightLeft, label: 'Swaps Done', value: user.swapsCount, color: 'text-primary', borderColor: 'border-l-primary' },
            { icon: Droplets, label: 'Water Saved', value: `${(user.swapsCount * 2700 / 1000).toFixed(1)}K L`, color: 'text-renovare-green', borderColor: 'border-l-renovare-green' },
            { icon: Star, label: `Level ${user.level}`, value: user.levelTitle, color: 'text-renovare-gold', borderColor: 'border-l-renovare-gold' },
          ].map((card, i) => (
            <motion.div
              key={i}
              className={`bg-card border border-border border-l-4 ${card.borderColor} rounded-lg p-4`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <card.icon size={20} className={`${card.color} mb-2`} />
              <p className="font-accent text-xl md:text-2xl text-foreground">{card.value}</p>
              <p className="font-body text-xs text-muted-foreground">{card.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Mode Selector */}
        <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-6">What do you want to do today?</h3>
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {[
            { title: 'SWAP', desc: 'Exchange fashion for free using Swap Credits', stat: `${swapItems.length} items available`, color: 'primary', borderColor: 'border-t-primary', textColor: 'text-primary', btnClass: 'bg-primary text-primary-foreground hover:bg-renovare-red-hover', icon: ArrowRightLeft, link: '/swap' },
            { title: 'RENT', desc: 'Borrow fashion for 3–7 days for events', stat: '₹50–₹500 per item', color: 'gold', borderColor: 'border-t-renovare-gold', textColor: 'text-renovare-gold', btnClass: 'bg-renovare-gold text-foreground hover:bg-renovare-gold/90', icon: CalendarClock, link: '/rent' },
            { title: 'SELL', desc: 'Quick cash from your unused drip', stat: 'Avg. item sells in 3 days', color: 'green', borderColor: 'border-t-renovare-green', textColor: 'text-renovare-green', btnClass: 'bg-renovare-green text-primary-foreground hover:bg-renovare-green-dark', icon: BadgeDollarSign, link: '/sell' },
          ].map((mode, i) => (
            <motion.div
              key={mode.title}
              className={`bg-card border border-border border-t-4 ${mode.borderColor} rounded-lg p-6 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1`}
              onClick={() => navigate(mode.link)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <mode.icon size={36} className={`${mode.textColor} mb-3`} strokeWidth={1.5} />
              <h4 className={`font-accent text-3xl ${mode.textColor} tracking-wider mb-1`}>{mode.title}</h4>
              <p className="font-body text-sm text-muted-foreground mb-2">{mode.desc}</p>
              <p className="font-body text-xs text-foreground/60 mb-4">{mode.stat}</p>
              <Button className={`${mode.btnClass} font-heading text-sm w-full transition-all hover:scale-[1.02] active:scale-[0.97]`}>
                {mode.title === 'SWAP' ? 'EXPLORE SWAPS' : mode.title === 'RENT' ? 'BROWSE RENTALS' : 'START SELLING'}
                <ArrowRight size={14} className="ml-1" />
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Trending */}
        <h3 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
          <Star size={20} className="text-renovare-gold" /> Trending on Campus
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide mb-10">
          {trendingItems.map((item) => (
            <ItemCard key={item.id} item={item} onClick={() => navigate(`/item/${item.id}`)} />
          ))}
        </div>

        {/* Leaderboard */}
        <h3 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
          <Trophy size={20} className="text-renovare-gold" /> Campus Champions This Week
        </h3>
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          {leaderboard.map((entry, i) => (
            <div key={i} className={`flex items-center gap-4 ${i > 0 ? 'mt-4 pt-4 border-t border-border' : ''}`}>
              <span className="font-accent text-2xl w-8">
                {i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}
              </span>
              <div className="flex-1">
                <p className="font-heading text-sm font-semibold text-foreground">@{entry.username}</p>
                <p className="font-body text-xs text-muted-foreground">{entry.swaps} swaps — Level {entry.level}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border md:hidden z-40">
        <div className="flex justify-around py-2">
          {[
            { icon: Home, label: 'Home', path: '/dashboard' },
            { icon: ArrowRightLeft, label: 'Swap', path: '/swap' },
            { icon: CalendarClock, label: 'Rent', path: '/rent' },
            { icon: BadgeDollarSign, label: 'Sell', path: '/sell' },
            { icon: UserIcon, label: 'Profile', path: '/profile' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-0.5 py-1 px-3 text-muted-foreground hover:text-primary transition-colors"
            >
              <item.icon size={20} />
              <span className="text-[10px] font-body">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

function ItemCard({ item, onClick }: { item: Item; onClick: () => void }) {
  const owner = getUserById(item.ownerId);
  const modeColors = { swap: 'bg-primary', rent: 'bg-renovare-gold', sell: 'bg-renovare-green' };

  return (
    <div
      onClick={onClick}
      className="min-w-[200px] max-w-[200px] bg-card border border-border rounded-lg overflow-hidden cursor-pointer transition-all hover:shadow-md hover:-translate-y-1 hover:border-primary/30 flex-shrink-0"
    >
      <div className="h-40 flex items-center justify-center relative" style={{ backgroundColor: item.images[0] }}>
        <span className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-heading font-semibold text-primary-foreground ${modeColors[item.mode]}`}>
          {item.mode.toUpperCase()}
        </span>
      </div>
      <div className="p-3">
        <p className="font-heading text-xs font-semibold text-foreground truncate">{item.title}</p>
        <div className="flex items-center gap-1 mt-1">
          {Array.from({ length: item.condition }).map((_, j) => (
            <Star key={j} size={10} className="fill-renovare-gold text-renovare-gold" />
          ))}
        </div>
        {item.mode === 'sell' && item.originalPrice && (
          <div className="mt-1">
            <span className="text-xs text-muted-foreground line-through mr-1">₹{item.originalPrice.toLocaleString()}</span>
            <span className="text-xs font-bold text-primary">₹{item.price?.toLocaleString()}</span>
          </div>
        )}
        {item.mode === 'rent' && <p className="text-xs text-renovare-gold font-semibold mt-1">₹{item.rentPerDay}/day</p>}
      </div>
    </div>
  );
}

export default Dashboard;
