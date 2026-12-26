import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, BadgeCheck, Droplets, Leaf, Recycle, Coins, Heart, ArrowLeft, MessageSquare } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import PageWrapper from '@/components/layout/PageWrapper';
import ItemCard from '@/components/items/ItemCard';
import ConfirmModal from '@/components/ui/ConfirmModal';

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, user, spendCredits } = useApp();
  const item = items.find(i => i.id === Number(id));
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [rentDays, setRentDays] = useState(3);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!item) navigate('/home'); }, [item, navigate]);
  if (!item) return null;

  const similar = items.filter(i => i.id !== item.id && i.campus === item.campus).slice(0, 3);
  const showSimilar = similar.length >= 2 ? similar : items.filter(i => i.id !== item.id).slice(0, 3);
  const savings = item.originalPrice && item.sellPrice ? Math.round(((item.originalPrice - item.sellPrice) / item.originalPrice) * 100) : null;

  const handleSwapConfirm = () => {
    spendCredits(item.credits ?? 0);
    setConfirmOpen(false);
    setSuccess(true);
    setTimeout(() => { setSuccess(false); navigate('/home'); }, 2500);
  };

  const MODE_PILL: Record<string, string> = {
    swap: 'bg-primary text-white',
    rent: 'bg-foreground text-white',
    sell: 'bg-gold text-white',
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {success && (
        <motion.div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <motion.div className="w-20 h-20 rounded-full bg-renovare-green flex items-center justify-center mb-5" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 250, damping: 15 }}>
            <span className="text-white text-4xl">✓</span>
          </motion.div>
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">Swap Confirmed!</h2>
          <p className="text-muted-foreground text-sm font-body">Redirecting you home...</p>
          <div className="flex gap-2 mt-5">
            {['#C41E3A', '#B8860B', '#15803D'].map((c, i) => (
              <motion.div key={i} className="w-3 h-3 rounded-sm" style={{ backgroundColor: c }} animate={{ y: [0, -16, 0] }} transition={{ duration: 0.6, delay: i * 0.1, repeat: 3 }} />
            ))}
          </div>
        </motion.div>
      )}

      <main className="pt-16">
        <PageWrapper>
          <div className="max-w-5xl mx-auto px-4 py-8">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground text-sm mb-6 hover:text-foreground font-body transition-colors">
              <ArrowLeft size={15} /> Back
            </button>

            <div className="grid md:grid-cols-[55%_45%] gap-8">
              {/* Left */}
              <div>
                <div className="aspect-square rounded-xl overflow-hidden bg-secondary border border-border">
                  <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="mt-4 bg-white border border-border rounded-xl p-4 flex items-center gap-3">
                  <img src={item.listerAvatar} alt={item.lister} className="w-11 h-11 rounded-full object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="font-heading font-bold text-foreground text-sm">{item.lister}</p>
                      {item.verified && <BadgeCheck size={13} className="text-blue-500" />}
                    </div>
                    <p className="text-muted-foreground font-body text-xs mt-0.5 flex items-center gap-1"><MapPin size={10} />{item.campus}</p>
                  </div>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary border border-border rounded-lg text-xs font-semibold font-body hover:bg-muted transition-colors">
                    <MessageSquare size={12} /> Chat
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-xs font-body text-muted-foreground bg-secondary px-3 py-1 rounded-sm border border-border">#{tag}</span>
                  ))}
                </div>
              </div>

              {/* Right */}
              <div>
                <span className={`inline-block px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-widest mb-3 font-body ${MODE_PILL[item.mode]}`}>{item.mode}</span>
                <h1 className="font-display text-2xl font-bold text-foreground leading-tight mb-2">{item.title}</h1>
                <p className="text-muted-foreground font-body text-sm flex items-center gap-1 mb-4"><MapPin size={12} />{item.campus}</p>

                <div className="flex items-center gap-2 mb-5">
                  <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">Condition:</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-sm border font-body ${item.condition === 'Mint' ? 'bg-green-50 border-green-200 text-green-700' : item.condition === 'Good' ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-secondary border-border text-muted-foreground'}`}>{item.condition}</span>
                  <span className="text-xs text-muted-foreground font-body">Size: {item.size}</span>
                </div>

                {/* Pricing */}
                <div className="bg-white border border-border rounded-xl p-5 mb-4">
                  {item.mode === 'swap' && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Coins size={20} className="text-gold" />
                        <span className="font-display text-4xl font-bold text-gold-dark">{item.credits}</span>
                        <span className="text-muted-foreground font-body font-semibold">Credits</span>
                      </div>
                      <p className={`font-body text-sm font-semibold ${user.credits >= (item.credits ?? 0) ? 'text-renovare-green' : 'text-primary'}`}>
                        {user.credits >= (item.credits ?? 0) ? `✓ You can afford this (${user.credits} credits)` : `✗ Need ${(item.credits ?? 0) - user.credits} more credits`}
                      </p>
                    </div>
                  )}
                  {item.mode === 'rent' && (
                    <div>
                      <div className="flex items-baseline gap-1 mb-3">
                        <span className="font-display text-4xl font-bold text-foreground">₹{item.rentPrice}</span>
                        <span className="text-muted-foreground font-body">/ day</span>
                      </div>
                      <div className="flex gap-2 mb-2">
                        {[3, 5, 7].map(d => (
                          <button key={d} onClick={() => setRentDays(d)} className={`px-4 py-2 rounded-lg text-sm font-semibold font-body border transition-all ${rentDays === d ? 'bg-foreground text-white border-foreground' : 'bg-white text-muted-foreground border-border'}`}>{d} days</button>
                        ))}
                      </div>
                      <p className="font-heading font-bold text-foreground">Total: ₹{(item.rentPrice ?? 0) * rentDays}</p>
                    </div>
                  )}
                  {item.mode === 'sell' && (
                    <div>
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="font-display text-4xl font-bold text-foreground">₹{item.sellPrice?.toLocaleString()}</span>
                        {item.originalPrice && <span className="text-muted-foreground line-through font-body text-sm">₹{item.originalPrice.toLocaleString()}</span>}
                      </div>
                      {savings && <p className="text-renovare-green font-body font-semibold text-sm">Save {savings}% off retail — ₹{(item.originalPrice! - item.sellPrice!).toLocaleString()} saved</p>}
                    </div>
                  )}
                </div>

                <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">{item.description}</p>

                {item.waterSaved > 0 && (
                  <div className="border border-renovare-green/30 bg-green-50 rounded-xl p-4 mb-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm"><Droplets size={14} className="text-renovare-green" /><span className="text-green-900 font-body">Saves <strong>{item.waterSaved.toLocaleString()} litres</strong> of water</span></div>
                    {item.co2Prevented && item.co2Prevented > 0 && <div className="flex items-center gap-2 text-sm"><Leaf size={14} className="text-renovare-green" /><span className="text-green-900 font-body">Prevents <strong>{item.co2Prevented} kg CO₂</strong></span></div>}
                    <div className="flex items-center gap-2 text-sm"><Recycle size={14} className="text-renovare-green" /><span className="text-green-900 font-body">1 garment saved from landfill</span></div>
                  </div>
                )}

                <button
                  onClick={() => item.mode === 'swap' ? setConfirmOpen(true) : undefined}
                  className="w-full py-4 bg-primary text-white font-bold font-body text-base rounded-lg hover:bg-renovare-red-hover transition-all active:scale-95 hover:shadow-lg hover:shadow-primary/20 mb-3"
                >
                  {item.mode === 'swap' && `Swap for ${item.credits} Credits`}
                  {item.mode === 'rent' && `Request to Rent — ₹${(item.rentPrice ?? 0) * rentDays}`}
                  {item.mode === 'sell' && `Buy Now — ₹${item.sellPrice?.toLocaleString()}`}
                </button>
                <button
                  onClick={() => setSaved(!saved)}
                  className={`w-full py-3 border rounded-lg font-body font-semibold text-sm transition-all active:scale-95 flex items-center justify-center gap-2 ${saved ? 'border-primary text-primary bg-primary/5' : 'border-border text-muted-foreground hover:border-primary/30'}`}
                >
                  <Heart size={15} className={saved ? 'fill-primary' : ''} />
                  {saved ? 'Saved to Wishlist' : 'Save to Wishlist'}
                </button>
              </div>
            </div>

            {showSimilar.length > 0 && (
              <section className="mt-12">
                <div className="mb-5 pb-4 border-b border-border">
                  <p className="font-body text-xs uppercase tracking-widest text-gold font-semibold mb-0.5">From the Same Campus</p>
                  <h2 className="font-heading text-lg font-bold text-foreground">You May Also Like</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {showSimilar.map((i, idx) => <ItemCard key={i.id} item={i} index={idx} />)}
                </div>
              </section>
            )}
          </div>
        </PageWrapper>
      </main>

      {item.mode === 'swap' && (
        <ConfirmModal item={item} isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={handleSwapConfirm} />
      )}
    </div>
  );
}
