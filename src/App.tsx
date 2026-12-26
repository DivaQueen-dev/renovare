import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppProvider } from '@/context/AppContext';
import { Toaster } from '@/components/ui/toaster';

// Pages
import Landing from '@/pages/Landing';
import Home from '@/pages/Home';
import SwapMode from '@/pages/SwapMode';
import RentMode from '@/pages/RentMode';
import SellMode from '@/pages/SellMode';
import ItemDetail from '@/pages/ItemDetail';
import ListItem from '@/pages/ListItem';
import Wallet from '@/pages/Wallet';
import Profile from '@/pages/Profile';
import Campus from '@/pages/Campus';
import NotFound from '@/pages/NotFound';

function AnimatedRoutes() {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Landing />} />
                <Route path="/home" element={<Home />} />
                <Route path="/swap" element={<SwapMode />} />
                <Route path="/rent" element={<RentMode />} />
                <Route path="/sell" element={<SellMode />} />
                <Route path="/item/:id" element={<ItemDetail />} />
                <Route path="/list" element={<ListItem />} />
                <Route path="/wallet" element={<Wallet />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/campus" element={<Campus />} />
                <Route path="/dashboard" element={<Navigate to="/home" replace />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </AnimatePresence>
    );
}

function App() {
    return (
        <AppProvider>
            <BrowserRouter>
                <AnimatedRoutes />
                <Toaster />
            </BrowserRouter>
        </AppProvider>
    );
}

export default App;
