import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { ITEMS, type RenovareItem } from '@/data/items';

interface AppUser {
    name: string;
    college: string;
    email: string;
    avatar: string;
    verified: boolean;
    credits: number;
    xp: number;
    level: string;
    swapsCompleted: number;
    itemsListed: number;
    waterSaved: number;
    co2Prevented: number;
    garmentsCirculated: number;
}

interface AppContextType {
    user: AppUser;
    items: RenovareItem[];
    notifications: number;
    activeMode: 'swap' | 'rent' | 'sell';
    creditsAnimation: number; // tracks animation trigger
    lastCreditsDelta: number; // +10 or -14 etc.
    addCredits: (amount: number) => void;
    spendCredits: (amount: number) => void;
    listItem: (item: Omit<RenovareItem, 'id'>) => void;
    setActiveMode: (mode: 'swap' | 'rent' | 'sell') => void;
}

const DEFAULT_USER: AppUser = {
    name: 'Arjun Mehta',
    college: 'Manipal Institute of Technology',
    email: 'arjun.mehta@manipal.edu',
    avatar: 'https://i.pravatar.cc/150?img=11',
    verified: true,
    credits: 22,
    xp: 340,
    level: 'Eco Warrior',
    swapsCompleted: 4,
    itemsListed: 7,
    waterSaved: 10800,
    co2Prevented: 12,
    garmentsCirculated: 4,
};

const CREDITS_KEY = 'renovare_credits';

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<AppUser>(() => {
        const saved = localStorage.getItem(CREDITS_KEY);
        if (saved) {
            return { ...DEFAULT_USER, credits: parseInt(saved, 10) };
        }
        return DEFAULT_USER;
    });
    const [items, setItems] = useState<RenovareItem[]>(ITEMS);
    const [activeMode, setActiveMode] = useState<'swap' | 'rent' | 'sell'>('swap');
    const [creditsAnimation, setCreditsAnimation] = useState(0);
    const [lastCreditsDelta, setLastCreditsDelta] = useState(0);

    useEffect(() => {
        localStorage.setItem(CREDITS_KEY, String(user.credits));
    }, [user.credits]);

    const addCredits = useCallback((amount: number) => {
        setUser((prev) => ({
            ...prev,
            credits: prev.credits + amount,
            itemsListed: prev.itemsListed + 1,
        }));
        setLastCreditsDelta(amount);
        setCreditsAnimation((n) => n + 1);
    }, []);

    const spendCredits = useCallback((amount: number) => {
        setUser((prev) => ({
            ...prev,
            credits: Math.max(0, prev.credits - amount),
            swapsCompleted: prev.swapsCompleted + 1,
            garmentsCirculated: prev.garmentsCirculated + 1,
        }));
        setLastCreditsDelta(-amount);
        setCreditsAnimation((n) => n + 1);
    }, []);

    const listItem = useCallback((item: Omit<RenovareItem, 'id'>) => {
        const newItem: RenovareItem = {
            ...item,
            id: Date.now(),
        };
        setItems((prev) => [newItem, ...prev]);
        addCredits(10);
    }, [addCredits]);

    return (
        <AppContext.Provider
            value={{
                user,
                items,
                notifications: 3,
                activeMode,
                creditsAnimation,
                lastCreditsDelta,
                addCredits,
                spendCredits,
                listItem,
                setActiveMode,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useApp = (): AppContextType => {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used inside AppProvider');
    return ctx;
};
