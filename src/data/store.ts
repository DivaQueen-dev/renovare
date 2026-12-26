// store.ts — localStorage-backed user session store
// Provides helper functions used by existing and new pages

import { dummyUsers, dummyItems, type User, type Item } from './dummyData';

const CURRENT_USER_KEY = 'renovare_current_user';

let users = [...dummyUsers];
let items = [...dummyItems];

// ─── Auth ────────────────────────────────────────────────────────────────────

export const loginUser = (email: string, password: string): User | null => {
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    }
    return user ?? null;
};

export const signUpUser = (data: {
    name: string;
    email: string;
    password: string;
    university: string;
}): User => {
    const newUser: User = {
        id: `user-${Date.now()}`,
        name: data.name,
        username: data.name.toLowerCase().replace(/\s+/g, '_'),
        email: data.email,
        password: data.password,
        university: data.university,
        batch: '2026',
        avatar: data.name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2),
        level: 1,
        levelTitle: 'Campus Newbie',
        xp: 0,
        xpMax: 50,
        credits: 10,
        badges: [],
        swapsCount: 0,
        itemsListed: 0,
        rating: 5.0,
        totalEarnings: 0,
        joinedDate: new Date().toISOString().slice(0, 10),
    };
    users.push(newUser);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    return newUser;
};

export const getCurrentUser = (): User | null => {
    try {
        const stored = localStorage.getItem(CURRENT_USER_KEY);
        if (!stored) return null;
        return JSON.parse(stored) as User;
    } catch {
        return null;
    }
};

export const setCurrentUser = (user: User | null) => {
    if (user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
        localStorage.removeItem(CURRENT_USER_KEY);
    }
};

// ─── Items ───────────────────────────────────────────────────────────────────

export const getItemsByMode = (mode: 'swap' | 'rent' | 'sell'): Item[] =>
    items.filter((i) => i.mode === mode);

export const getItemById = (id: string): Item | undefined =>
    items.find((i) => i.id === id);

export const getUserById = (id: string): User | undefined =>
    users.find((u) => u.id === id);

export const getAllItems = (): Item[] => items;

export const addItem = (item: Item) => {
    items = [item, ...items];
};

// ─── Swaps ───────────────────────────────────────────────────────────────────

export const getSwaps = () => {
    // Returns mock swap history
    return [
        { id: 'swap-1', status: 'completed', createdAt: '2026-01-17' },
        { id: 'swap-2', status: 'pending', createdAt: '2026-03-05' },
    ];
};
