import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BadgeCheck, Coins } from 'lucide-react';
import type { RenovareItem } from '@/data/items';

interface ItemCardProps {
    item: RenovareItem;
    index?: number;
}

const MODE_PILL: Record<string, string> = {
    swap: 'bg-primary text-white',
    rent: 'bg-foreground text-white',
    sell: 'bg-renovare-green text-white',
};

const CONDITION_PILL: Record<string, string> = {
    Mint: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    Good: 'bg-amber-50 text-amber-700 border border-amber-200',
    Fair: 'bg-orange-50 text-orange-700 border border-orange-200',
    Worn: 'bg-muted text-muted-foreground border border-border',
};

export default function ItemCard({ item, index = 0 }: ItemCardProps) {
    const navigate = useNavigate();
    const savings = item.mode === 'sell' && item.originalPrice && item.sellPrice
        ? Math.round(((item.originalPrice - item.sellPrice) / item.originalPrice) * 100)
        : null;

    return (
        <motion.div
            className="bg-white border border-border rounded-xl overflow-hidden cursor-pointer group hover:shadow-lg hover:shadow-black/8 hover:border-gold/40 transition-all duration-300"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.3 }}
            whileHover={{ y: -3 }}
            onClick={() => navigate(`/item/${item.id}`)}
        >
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                />
                <span className={`absolute top-2 left-2 px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-widest ${MODE_PILL[item.mode]}`}>
                    {item.mode}
                </span>
                <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-sm text-[10px] font-semibold ${CONDITION_PILL[item.condition]}`}>
                    {item.condition}
                </span>
                {savings && (
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-sm text-[10px] font-bold bg-gold text-white">
                        {savings}% OFF
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="p-3 border-t border-border/60">
                <h3 className="font-heading font-bold text-foreground text-sm leading-snug truncate">{item.title}</h3>
                <p className="text-muted-foreground text-[11px] font-body mt-0.5 truncate">{item.campus.split(',')[0].split('—')[0].trim()}</p>

                {/* Lister */}
                <div className="flex items-center gap-1.5 mt-2">
                    <img src={item.listerAvatar} alt={item.lister} className="w-4 h-4 rounded-full object-cover" />
                    <span className="text-muted-foreground text-[11px] font-body">{item.lister}</span>
                    {item.verified && <BadgeCheck size={11} className="text-blue-500 flex-shrink-0" />}
                </div>

                {/* Price row */}
                <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-border/40">
                    <div>
                        {item.mode === 'swap' && (
                            <div className="flex items-center gap-1">
                                <Coins size={12} className="text-gold" />
                                <span className="text-gold-dark font-bold font-accent text-sm">{item.credits} Credits</span>
                            </div>
                        )}
                        {item.mode === 'rent' && (
                            <span className="text-foreground font-bold font-accent text-sm">₹{item.rentPrice}/day</span>
                        )}
                        {item.mode === 'sell' && (
                            <div className="flex items-center gap-1.5">
                                <span className="text-foreground font-bold font-accent text-sm">₹{item.sellPrice?.toLocaleString()}</span>
                                {item.originalPrice && (
                                    <span className="text-muted-foreground text-[11px] line-through">₹{item.originalPrice?.toLocaleString()}</span>
                                )}
                            </div>
                        )}
                    </div>
                    <button
                        className="text-[10px] font-bold text-primary border border-primary/30 px-2.5 py-1 rounded-sm hover:bg-primary hover:text-white transition-all active:scale-95"
                        onClick={e => { e.stopPropagation(); navigate(`/item/${item.id}`); }}
                    >
                        View
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
