import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Droplets, Recycle } from 'lucide-react';
import renovareLogo from '@/assets/renovare-logo.png';

const MODES = [
    { label: 'SWAP', sub: 'Zero money. Pure community.', color: 'text-primary', bg: 'bg-primary/5', border: 'border-primary/20', path: '/swap' },
    { label: 'RENT', sub: 'Borrow for Rs 50 to 500 per day.', color: 'text-foreground', bg: 'bg-secondary', border: 'border-border', path: '/rent' },
    { label: 'SELL', sub: 'Earn from your wardrobe.', color: 'text-gold-dark', bg: 'bg-gold-light/50', border: 'border-gold/30', path: '/sell' },
];

const HOW_STEPS = [
    { n: '01', title: 'Verify your college email', desc: 'Only students on your campus can join.' },
    { n: '02', title: 'List a piece you rarely wear', desc: 'Earn 10 Swap Credits instantly.' },
    { n: '03', title: 'Discover and claim', desc: 'Spend your Credits on something you actually love.' },
];

const TESTIMONIALS = [
    { quote: "I rented a lehenga that would have cost Rs. 12,000. Paid just Rs. 350 for three days. RENOVARE is a miracle.", name: 'Aanya M.', college: 'BITS Pilani Goa' },
    { quote: "Listed my old kurtas, earned 40 credits in a week. My campus wardrobe game is now unmatched.", name: 'Rohan K.', college: 'Manipal Institute of Technology' },
    { quote: "The swap economy is real. I have not spent a single rupee on fashion since March.", name: 'Sneha P.', college: 'Christ University, Bangalore' },
];

const STATS = [
    { val: '2,700L', label: 'Water saved per swap' },
    { val: '3 kg', label: 'CO2 prevented per item' },
    { val: '65%', label: 'Average discount vs retail' },
    { val: 'Rs. 0', label: 'Cost to swap' },
];

export default function Landing() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-background font-body">
            {/* Nav */}
            <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-white/95 backdrop-blur-md border-b border-border flex items-center px-6">
                <img src={renovareLogo} alt="RENOVARE" className="h-7 object-contain" />
                <div className="hidden md:flex items-center gap-1 ml-10">
                    {['Swap', 'Rent', 'Sell'].map(l => (
                        <button key={l} onClick={() => navigate(`/${l.toLowerCase()}`)}
                            className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground font-body font-medium transition-colors">{l}</button>
                    ))}
                </div>
                <div className="ml-auto flex gap-3">
                    <button onClick={() => navigate('/home')} className="px-4 py-2 text-sm font-semibold text-foreground border border-border rounded-sm hover:bg-secondary transition-all">
                        Sign In
                    </button>
                    <button onClick={() => navigate('/home')}
                        className="px-4 py-2 text-sm font-semibold bg-primary text-white rounded-sm hover:bg-renovare-red-hover transition-all active:scale-95">
                        Get Started
                    </button>
                </div>
            </nav>

            {/* Hero */}
            <section className="min-h-screen pt-16 flex items-center relative overflow-hidden indian-dots">
                <div className="absolute top-20 left-8 w-40 h-40 border border-gold/20 rounded-full" />
                <div className="absolute top-24 left-12 w-28 h-28 border border-gold/15 rounded-full" />
                <div className="absolute bottom-20 right-8 w-52 h-52 border border-primary/10 rounded-full" />
                <div className="absolute bottom-24 right-14 w-36 h-36 border border-primary/8 rounded-full" />

                <div className="container mx-auto px-6 py-24 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.p className="font-body text-xs uppercase tracking-[0.4em] text-gold font-semibold mb-6"
                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                            India&apos;s First Campus Circular Fashion Economy
                        </motion.p>

                        <div className="flex items-center justify-center gap-3 mb-8">
                            <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold/60" />
                            <span className="text-gold text-lg">✦</span>
                            <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold/60" />
                        </div>

                        <motion.h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-bold text-foreground leading-[1.05] mb-6"
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
                            Where Campus<br />
                            <span className="text-primary italic">Fashion</span>{' '}
                            <span className="text-gradient-gold">Breathes Again</span>
                        </motion.h1>

                        <motion.p className="font-body text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
                            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}>
                            Swap, rent, or sell fashion with verified students on your campus.
                            Powered by Swap Credits &mdash; <em className="font-accent text-gold-dark not-italic font-semibold">no money, just community</em>.
                        </motion.p>

                        <motion.div className="flex items-center justify-center gap-4"
                            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}>
                            <button onClick={() => navigate('/home')}
                                className="px-8 py-4 bg-primary text-white font-bold font-body rounded-sm hover:bg-renovare-red-hover transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-primary/20">
                                Join Your Campus <ArrowRight size={16} />
                            </button>
                            <button onClick={() => navigate('/swap')}
                                className="px-8 py-4 bg-white text-foreground font-semibold font-body rounded-sm border border-border hover:border-gold/40 hover:bg-secondary transition-all">
                                Browse Items
                            </button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="border-y border-border bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
                        {STATS.map(({ val, label }, i) => (
                            <motion.div key={label} className="py-8 px-6 text-center"
                                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                                <p className="font-display text-4xl font-bold text-gold-dark mb-1">{val}</p>
                                <p className="font-body text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mode Cards */}
            <section className="py-24 px-6">
                <div className="container mx-auto max-w-5xl">
                    <div className="text-center mb-14">
                        <p className="font-body text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">Three Ways to Participate</p>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Choose Your Mode</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {MODES.map(({ label, sub, color, bg, border, path }, i) => (
                            <motion.div key={label} className={`${bg} border ${border} rounded-xl p-8 cursor-pointer group hover:shadow-lg transition-all`}
                                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -4 }} onClick={() => navigate(path)}>
                                <h3 className={`font-display text-4xl font-bold ${color} mb-2`}>{label}</h3>
                                <div className="h-px bg-current opacity-20 my-4" />
                                <p className="font-body text-muted-foreground text-sm">{sub}</p>
                                <div className={`mt-6 flex items-center gap-1 text-xs font-semibold ${color} group-hover:gap-2 transition-all`}>
                                    Explore <ArrowRight size={12} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="py-24 px-6 bg-secondary border-y border-border">
                <div className="container mx-auto max-w-4xl">
                    <div className="text-center mb-14">
                        <p className="font-body text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">Simple as a Bazaar</p>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">How It Works</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-10">
                        {HOW_STEPS.map(({ n, title, desc }, i) => (
                            <motion.div key={n} className="text-center"
                                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                                <div className="w-16 h-16 rounded-full border-2 border-gold/50 bg-white flex items-center justify-center mx-auto mb-5">
                                    <span className="font-display text-xl font-bold text-gold-dark">{n}</span>
                                </div>
                                <h3 className="font-heading text-lg font-bold text-foreground mb-2">{title}</h3>
                                <p className="font-body text-sm text-muted-foreground leading-relaxed">{desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact */}
            <section className="py-24 px-6 bg-foreground">
                <div className="container mx-auto max-w-4xl text-center">
                    <p className="font-body text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-4">For the Planet</p>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
                        Every Swap Saves <span className="text-gradient-gold">2,700 Litres</span>
                    </h2>
                    <p className="font-body text-white/60 max-w-xl mx-auto mb-10">
                        Fashion is the second most polluting industry globally. One swap changes that. Imagine a million swaps.
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { Icon: Droplets, stat: '10,800L', label: 'water per listing' },
                            { Icon: Leaf, stat: '3 kg', label: 'CO2 prevented' },
                            { Icon: Recycle, stat: '100%', label: 'circular economy' },
                        ].map(({ Icon, stat, label }, i) => (
                            <motion.div key={label} className="border border-white/10 rounded-xl p-6"
                                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                                <Icon size={24} className="text-gold mx-auto mb-3" />
                                <p className="font-display text-3xl font-bold text-white">{stat}</p>
                                <p className="font-body text-xs text-white/50 mt-1 uppercase tracking-wider">{label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 px-6 indian-dots">
                <div className="container mx-auto max-w-5xl">
                    <div className="text-center mb-14">
                        <p className="font-body text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">Campus Voices</p>
                        <h2 className="font-display text-4xl font-bold text-foreground">Students Love It</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {TESTIMONIALS.map(({ quote, name, college }, i) => (
                            <motion.div key={name}
                                className="bg-white border border-border rounded-xl p-6 hover:border-gold/40 hover:shadow-md transition-all"
                                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                                <div className="text-gold text-3xl font-accent leading-none mb-4 opacity-70">&ldquo;</div>
                                <p className="font-accent italic text-foreground/80 text-base leading-relaxed mb-5">{quote}</p>
                                <div className="flex items-center gap-3 pt-3 border-t border-border">
                                    <div className="w-8 h-8 rounded-full bg-gold-light flex items-center justify-center">
                                        <span className="font-heading text-gold-dark font-bold text-sm">{name[0]}</span>
                                    </div>
                                    <div>
                                        <p className="font-heading text-foreground font-bold text-sm">{name}</p>
                                        <p className="font-body text-muted-foreground text-[11px]">{college}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border bg-white py-12 px-6">
                <div className="container mx-auto max-w-5xl flex flex-col md:flex-row items-center justify-between gap-4">
                    <img src={renovareLogo} alt="RENOVARE" className="h-6 object-contain" />
                    <div className="flex items-center gap-3">
                        <div className="h-px w-16 bg-gold/30" />
                        <span className="font-body text-muted-foreground text-xs">SDG 12 &mdash; Responsible Consumption &amp; Production</span>
                        <div className="h-px w-16 bg-gold/30" />
                    </div>
                    <p className="font-body text-xs text-muted-foreground">&copy; 2026 RENOVARE. Made in India &#127470;&#127475;</p>
                </div>
            </footer>
        </div>
    );
}
