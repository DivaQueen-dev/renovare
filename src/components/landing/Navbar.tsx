import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getCurrentUser } from '@/data/store';
import { useNavigate } from 'react-router-dom';
import renovareLogo from '@/assets/renovare-logo.png';

interface NavbarProps {
  onLoginClick: () => void;
  onSignUpClick: () => void;
}

const Navbar = ({ onLoginClick, onSignUpClick }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '/about' },
    { label: 'How It Works', href: '#modes' },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <div className="w-8" />

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                if (link.href.startsWith('/')) {
                  e.preventDefault();
                  navigate(link.href);
                }
              }}
              className="font-heading text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}

          {currentUser ? (
            <Button
              onClick={() => navigate('/dashboard')}
              className="bg-primary text-primary-foreground font-heading text-sm hover:bg-renovare-red-hover transition-all hover:scale-[1.03] active:scale-[0.97]"
            >
              Dashboard
            </Button>
          ) : (
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={onLoginClick}
                className="border-primary text-primary font-heading text-sm hover:bg-primary/5 transition-all hover:scale-[1.03] active:scale-[0.97]"
              >
                Login
              </Button>
              <Button
                onClick={onSignUpClick}
                className="bg-primary text-primary-foreground font-heading text-sm hover:bg-renovare-red-hover transition-all hover:scale-[1.03] active:scale-[0.97]"
              >
                Sign Up
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (link.href.startsWith('/')) {
                      e.preventDefault();
                      navigate(link.href);
                    }
                  }}
                  className="font-heading text-base font-medium text-muted-foreground"
                >
                  {link.label}
                </a>
              ))}
              {currentUser ? (
                <Button onClick={() => { setMobileOpen(false); navigate('/dashboard'); }} className="bg-primary text-primary-foreground font-heading">
                  Dashboard
                </Button>
              ) : (
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => { setMobileOpen(false); onLoginClick(); }} className="flex-1 border-primary text-primary font-heading">
                    Login
                  </Button>
                  <Button onClick={() => { setMobileOpen(false); onSignUpClick(); }} className="flex-1 bg-primary text-primary-foreground font-heading">
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
