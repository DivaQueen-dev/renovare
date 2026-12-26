import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import CategoriesSection from '@/components/landing/CategoriesSection';
import ModesSection from '@/components/landing/ModesSection';
import ImpactSection from '@/components/landing/ImpactSection';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import Footer from '@/components/landing/Footer';
import AuthModal from '@/components/AuthModal';

const Index = () => {
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const navigate = useNavigate();

  const openLogin = useCallback(() => { setAuthTab('login'); setAuthOpen(true); }, []);
  const openSignUp = useCallback(() => { setAuthTab('signup'); setAuthOpen(true); }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={openLogin} onSignUpClick={openSignUp} />
      <HeroSection onGetStarted={openSignUp} />
      <CategoriesSection />
      <ModesSection />
      <ImpactSection />
      <TestimonialsSection />
      <Footer />
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        initialTab={authTab}
        onSuccess={() => navigate('/dashboard')}
      />
    </div>
  );
};

export default Index;
