import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Check, X, Image as ImageIcon, ArrowRight, Coins } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import PageWrapper from '@/components/layout/PageWrapper';

const STEPS = ['Photos', 'Details', 'Mode & Pricing'];
const CATEGORIES = ['Tops & Sets', 'Ethnic Wear', 'Footwear', 'Bags', 'Accessories', 'Outerwear', 'Dresses', 'Bottoms', 'Jewellery', 'Other'];
const CONDITIONS = [
    { value: 'Mint', desc: 'Worn 0–1 times, like new' },
    { value: 'Good', desc: 'Worn 2–5 times, minor wear' },
    { value: 'Fair', desc: 'Worn 6+ times, visible wear' },
    { value: 'Worn', desc: 'Heavy use, priced accordingly' },
] as const;
type ConditionType = typeof CONDITIONS[number]['value'];

export default function ListItem() {
    const { listItem, user } = useApp();
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [photos, setPhotos] = useState<string[]>([]);
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [size, setSize] = useState('');
    const [condition, setCondition] = useState<ConditionType>('Good');
    const [desc, setDesc] = useState('');
    const [tags, setTags] = useState('');
    const [mode, setMode] = useState<'swap' | 'rent' | 'sell'>('swap');
    const [rentPrice, setRentPrice] = useState('');
    const [sellPrice, setSellPrice] = useState('');
    const [origPrice, setOrigPrice] = useState('');
    const [success, setSuccess] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);

    const discount = origPrice && sellPrice ? Math.round(((Number(origPrice) - Number(sellPrice)) / Number(origPrice)) * 100) : null;

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        Array.from(e.target.files ?? []).forEach(file => {
            const reader = new FileReader();
            reader.onload = ev => setPhotos(prev => [...prev, ev.target?.result as string].slice(0, 3));
            reader.readAsDataURL(file);
        });
    };

    const handleSubmit = () => {
        listItem({
            title: name, category, mode, condition,
            credits: mode === 'swap' ? 10 : undefined,
            rentPrice: mode === 'rent' ? Number(rentPrice) : undefined,
            sellPrice: mode === 'sell' ? Number(sellPrice) : undefined,
            originalPrice: mode === 'sell' ? Number(origPrice) : undefined,
            size, campus: user.college,
            lister: user.name.split(' ')[0] + ' M.',
            listerAvatar: user.avatar, verified: user.verified,
            images: photos.length > 0 ? photos : ['https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600'],
            description: desc, waterSaved: 2700, co2Prevented: 3,
            tags: tags.split(',').map(t => t.trim()).filter(Boolean),
        });
        setSuccess(true);
    };

    if (success) {
        return (
            <div className="min-h-screen bg-background">
                <Navbar /><Sidebar />
                <main className="pt-16 lg:pl-60 flex items-center justify-center min-h-screen">
                    <motion.div className="text-center p-10" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}>
                        <div className="flex items-center justify-center gap-2 mb-6">
                            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
                            <span className="text-gold text-xl">✦</span>
                            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
                        </div>
                        <motion.div
                            className="w-20 h-20 rounded-full bg-renovare-green flex items-center justify-center mx-auto mb-5 border border-renovare-green/30"
                            initial={{ scale: 0 }} animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 250, damping: 12 }}
                        >
                            <Check size={36} className="text-white" />
                        </motion.div>
                        <h2 className="font-display text-3xl font-bold text-foreground mb-2">Your item is live!</h2>
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Coins size={18} className="text-gold" />
                            <span className="font-accent italic text-gold-dark text-xl">You earned +10 Swap Credits</span>
                        </div>
                        <p className="text-muted-foreground font-body text-sm mb-10">New balance: <strong className="text-foreground font-accent">{user.credits} credits</strong></p>
                        <div className="flex gap-3 justify-center">
                            <button onClick={() => navigate('/home')} className="px-6 py-3 bg-primary text-white font-semibold font-body rounded-lg hover:bg-renovare-red-hover transition-all active:scale-95">View Feed</button>
                            <button onClick={() => { setSuccess(false); setStep(0); setPhotos([]); setName(''); }}
                                className="px-6 py-3 border border-border text-muted-foreground font-semibold font-body rounded-lg hover:bg-secondary transition-all active:scale-95">List Another</button>
                        </div>
                    </motion.div>
                </main>
            </div>
        );
    }

    const inputClass = "mt-1.5 w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground text-sm font-body focus:outline-none focus:border-primary/40 placeholder:text-muted-foreground";

    return (
        <div className="min-h-screen bg-background">
            <Navbar /><Sidebar />
            <main className="pt-16 lg:pl-60">
                <PageWrapper>
                    <div className="p-6 max-w-2xl mx-auto">
                        <div className="mb-6 pb-5 border-b border-border">
                            <p className="font-body text-xs uppercase tracking-widest text-gold font-semibold mb-1">Start Earning</p>
                            <h1 className="font-display text-3xl font-bold text-foreground">List an Item</h1>
                        </div>

                        {/* Steps */}
                        <div className="flex items-center gap-2 mb-8">
                            {STEPS.map((s, i) => (
                                <div key={s} className="flex items-center gap-2 flex-1">
                                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 font-body ${i < step ? 'bg-renovare-green text-white' : i === step ? 'bg-primary text-white' : 'bg-secondary text-muted-foreground border border-border'}`}>
                                        {i < step ? <Check size={12} /> : i + 1}
                                    </div>
                                    <span className={`text-xs font-semibold font-body ${i === step ? 'text-foreground' : 'text-muted-foreground'}`}>{s}</span>
                                    {i < STEPS.length - 1 && <div className="flex-1 h-px bg-border" />}
                                </div>
                            ))}
                        </div>

                        <div className="bg-white border border-border rounded-xl p-6">
                            <AnimatePresence mode="wait">
                                {/* Step 1: Photos */}
                                {step === 0 && (
                                    <motion.div key="photos" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                                        <h2 className="font-heading text-lg font-bold text-foreground mb-1">Upload Photos</h2>
                                        <p className="text-muted-foreground font-body text-sm mb-5">Good photos get more attention. Minimum 1 required.</p>
                                        <div onClick={() => fileRef.current?.click()}
                                            className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-gold/40 hover:bg-gold-light/20 transition-all mb-4">
                                            <Upload size={28} className="mx-auto mb-3 text-muted-foreground" />
                                            <p className="font-heading font-bold text-foreground text-sm">Drop photos here or click to upload</p>
                                            <p className="text-muted-foreground font-body text-xs mt-1">JPG, PNG — up to 3 photos</p>
                                            <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={handlePhotoUpload} />
                                        </div>
                                        <div className="grid grid-cols-3 gap-3">
                                            {[0, 1, 2].map(i => (
                                                <div key={i} className="aspect-square rounded-xl border-2 border-dashed border-border overflow-hidden relative bg-secondary">
                                                    {photos[i] ? (
                                                        <><img src={photos[i]} alt="" className="w-full h-full object-cover" /><button className="absolute top-1 right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center" onClick={() => setPhotos(p => p.filter((_, j) => j !== i))}><X size={10} className="text-white" /></button></>
                                                    ) : <div className="w-full h-full flex items-center justify-center"><ImageIcon size={18} className="text-border" /></div>}
                                                </div>
                                            ))}
                                        </div>
                                        <button onClick={() => setStep(1)} disabled={photos.length === 0}
                                            className="w-full mt-6 py-3 bg-primary text-white font-bold font-body rounded-lg hover:bg-renovare-red-hover transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                            Next: Add Details <ArrowRight size={15} />
                                        </button>
                                    </motion.div>
                                )}

                                {/* Step 2: Details */}
                                {step === 1 && (
                                    <motion.div key="details" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="space-y-4">
                                        <h2 className="font-heading text-lg font-bold text-foreground mb-1">Item Details</h2>
                                        <div>
                                            <label className="text-xs font-semibold font-body text-muted-foreground uppercase tracking-wider">Item Name *</label>
                                            <input value={name} onChange={e => setName(e.target.value)} className={inputClass} placeholder="e.g. Off-White Linen Co-ord Set" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="text-xs font-semibold font-body text-muted-foreground uppercase tracking-wider">Category *</label>
                                                <select value={category} onChange={e => setCategory(e.target.value)} className={`${inputClass} cursor-pointer`}>
                                                    <option value="">Select...</option>
                                                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                                                </select>
                                            </div>
                                            <div>
                                                <label className="text-xs font-semibold font-body text-muted-foreground uppercase tracking-wider">Size *</label>
                                                <input value={size} onChange={e => setSize(e.target.value)} className={inputClass} placeholder="M, L, UK 9..." />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold font-body text-muted-foreground uppercase tracking-wider mb-2 block">Condition *</label>
                                            <div className="grid grid-cols-2 gap-2">
                                                {CONDITIONS.map(({ value, desc: d }) => (
                                                    <button key={value} onClick={() => setCondition(value)}
                                                        className={`text-left p-3 rounded-lg border-2 transition-all ${condition === value ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}>
                                                        <p className={`font-heading text-sm font-bold ${condition === value ? 'text-primary' : 'text-foreground'}`}>{value}</p>
                                                        <p className="text-muted-foreground font-body text-[11px] mt-0.5">{d}</p>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold font-body text-muted-foreground uppercase tracking-wider">Description</label>
                                            <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={3} className={`${inputClass} resize-none`} placeholder="Tell buyers about the item..." />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold font-body text-muted-foreground uppercase tracking-wider">Tags (comma separated)</label>
                                            <input value={tags} onChange={e => setTags(e.target.value)} className={inputClass} placeholder="ethnic, summer, cotton..." />
                                        </div>
                                        <div className="flex gap-3 pt-2">
                                            <button onClick={() => setStep(0)} className="px-5 py-3 border border-border text-muted-foreground font-semibold font-body rounded-lg hover:bg-secondary transition-all">Back</button>
                                            <button onClick={() => setStep(2)} disabled={!name || !category || !size}
                                                className="flex-1 py-3 bg-primary text-white font-bold font-body rounded-lg hover:bg-renovare-red-hover transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                                Next: Mode &amp; Pricing <ArrowRight size={15} />
                                            </button>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Step 3: Mode & Pricing */}
                                {step === 2 && (
                                    <motion.div key="mode" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                                        <h2 className="font-heading text-lg font-bold text-foreground mb-5">How do you want to list?</h2>
                                        <div className="grid grid-cols-3 gap-3 mb-5">
                                            {([
                                                { val: 'swap', label: 'SWAP', clr: '#C41E3A' },
                                                { val: 'rent', label: 'RENT', clr: '#1A1A1A' },
                                                { val: 'sell', label: 'SELL', clr: '#B8860B' },
                                            ] as const).map(({ val, label, clr }) => (
                                                <button key={val} onClick={() => setMode(val)}
                                                    className={`py-4 rounded-xl border-2 font-display font-bold text-2xl transition-all ${mode === val ? 'border-current' : 'border-border text-muted-foreground'}`}
                                                    style={mode === val ? { color: clr, borderColor: clr, background: `${clr}10` } : {}}>
                                                    {label}
                                                </button>
                                            ))}
                                        </div>

                                        <div className="bg-gold-light/60 border border-gold/30 rounded-xl p-4 mb-5">
                                            <p className="font-heading text-sm font-bold text-foreground mb-1">You earn instantly</p>
                                            <div className="flex items-center gap-2">
                                                <Coins size={18} className="text-gold" />
                                                <span className="font-display text-2xl font-bold text-gold-dark">+10 Credits</span>
                                            </div>
                                            <p className="text-muted-foreground text-xs font-body mt-1">Your new balance: {user.credits + 10} Credits</p>
                                        </div>

                                        {mode === 'swap' && (
                                            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-5">
                                                <p className="text-primary font-heading font-bold text-sm">No pricing needed for swaps!</p>
                                                <p className="text-primary/70 font-body text-xs mt-0.5">Earn 10 credits when listed. Buyers spend credits from their own balance.</p>
                                            </div>
                                        )}
                                        {mode === 'rent' && (
                                            <div className="mb-5">
                                                <label className="text-xs font-semibold font-body text-muted-foreground uppercase tracking-wider">Daily Rental Price (₹) *</label>
                                                <input value={rentPrice} onChange={e => setRentPrice(e.target.value)} type="number" className={inputClass} placeholder="e.g. 350" />
                                                <p className="text-muted-foreground font-body text-xs mt-1">Suggested: ₹100–₹500/day</p>
                                            </div>
                                        )}
                                        {mode === 'sell' && (
                                            <div className="space-y-3 mb-5">
                                                <div>
                                                    <label className="text-xs font-semibold font-body text-muted-foreground uppercase tracking-wider">Selling Price (₹) *</label>
                                                    <input value={sellPrice} onChange={e => setSellPrice(e.target.value)} type="number" className={inputClass} placeholder="e.g. 2800" />
                                                </div>
                                                <div>
                                                    <label className="text-xs font-semibold font-body text-muted-foreground uppercase tracking-wider">Original Retail Price (₹)</label>
                                                    <input value={origPrice} onChange={e => setOrigPrice(e.target.value)} type="number" className={inputClass} placeholder="e.g. 7500" />
                                                </div>
                                                {discount !== null && <p className="text-renovare-green font-body font-semibold text-sm">Buyers save {discount}% off retail — great deal!</p>}
                                            </div>
                                        )}
                                        <div className="flex gap-3">
                                            <button onClick={() => setStep(1)} className="px-5 py-3 border border-border text-muted-foreground font-semibold font-body rounded-lg hover:bg-secondary transition-all">Back</button>
                                            <button onClick={handleSubmit} className="flex-1 py-3 bg-primary text-white font-bold font-body rounded-lg hover:bg-renovare-red-hover transition-all active:scale-95">
                                                List Item &amp; Earn Credits
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </PageWrapper>
            </main>
        </div>
    );
}
