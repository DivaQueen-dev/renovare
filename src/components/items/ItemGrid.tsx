import type { ReactNode } from 'react';

interface ItemGridProps {
    children: ReactNode;
    cols?: 2 | 3;
}

export default function ItemGrid({ children, cols = 3 }: ItemGridProps) {
    return (
        <div className={`grid gap-4 ${cols === 3 ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
            {children}
        </div>
    );
}
