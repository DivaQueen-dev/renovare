import { Instagram, Twitter, Linkedin } from 'lucide-react';
import renovareLogo from '@/assets/renovare-logo.png';

const Footer = () => {
  return (
    <footer className="border-t-2 border-primary bg-card">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <img src={renovareLogo} alt="RENOVARE" className="h-8 object-contain mb-1" />
            <p className="font-body text-sm text-muted-foreground">Swap. Rent. Sell. Your Drip.</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
            {['About', 'How It Works', 'Blog', 'Contact', 'Privacy Policy'].map((link) => (
              <a
                key={link}
                href="#"
                className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex gap-4 md:justify-end">
            {[Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all hover:scale-110"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="rangoli-divider w-full mb-4" />
        <div className="paisley-divider w-48 mx-auto mb-6" />

        <p className="font-body text-xs text-muted-foreground text-center">
          © 2026 RENOVARE by Drip Droppers | Built for Indian Students
        </p>
      </div>
    </footer>
  );
};

export default Footer;
