import { ChevronDown } from 'lucide-react';

interface FilterBarProps {
    categories: string[];
    activeCategory: string;
    onCategoryChange: (c: string) => void;
    sortOptions?: string[];
    activeSort?: string;
    onSortChange?: (s: string) => void;
    extra?: React.ReactNode;
}

export default function FilterBar({
    categories,
    activeCategory,
    onCategoryChange,
    sortOptions,
    activeSort,
    onSortChange,
    extra,
}: FilterBarProps) {
    return (
        <div className="flex flex-wrap items-center gap-2 py-2">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide flex-1">
                {['All', ...categories].map((cat) => {
                    const val = cat === 'All' ? 'all' : cat;
                    const active = activeCategory === val;
                    return (
                        <button
                            key={cat}
                            onClick={() => onCategoryChange(val)}
                            className={`flex-shrink-0 px-3 py-1.5 rounded-sm text-xs font-semibold font-body transition-all border active:scale-95 ${active
                                    ? 'bg-primary text-white border-primary'
                                    : 'bg-white text-muted-foreground border-border hover:border-primary/30 hover:text-foreground'
                                }`}
                        >
                            {cat}
                        </button>
                    );
                })}
            </div>

            {sortOptions && onSortChange && (
                <div className="relative flex-shrink-0">
                    <select
                        value={activeSort}
                        onChange={e => onSortChange(e.target.value)}
                        className="appearance-none pl-3 pr-7 py-1.5 rounded-sm text-xs font-semibold font-body bg-white text-foreground border border-border cursor-pointer focus:outline-none hover:border-primary/30"
                    >
                        {sortOptions.map(s => <option key={s}>{s}</option>)}
                    </select>
                    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                </div>
            )}

            {extra}
        </div>
    );
}
