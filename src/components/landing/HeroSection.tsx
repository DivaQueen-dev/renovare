import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, Shirt, Watch, Gem, ShoppingBag, Glasses } from 'lucide-react';
import renovareLogo from '@/assets/renovare-logo.png';

interface HeroSectionProps {
  onGetStarted: () => void;
}

const floatingItems = [
  { Icon: Shirt, x: '10%', y: '20%', delay: 0, size: 32 },
  { Icon: Watch, x: '80%', y: '15%', delay: 0.5, size: 28 },
  { Icon: Gem, x: '85%', y: '65%', delay: 1, size: 24 },
  { Icon: ShoppingBag, x: '15%', y: '70%', delay: 1.5, size: 30 },
  { Icon: Glasses, x: '70%', y: '80%', delay: 2, size: 26 },
];

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const circleY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-grain kolam-pattern"
    >
      {/* Parallax red circle */}
      <motion.div
        className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full opacity-[0.06]"
        style={{
          background: 'radial-gradient(circle, hsl(353 82% 50%) 0%, transparent 70%)',
          y: circleY,
        }}
      />

      {/* Floating fashion items */}
      {floatingItems.map(({ Icon, x, y, delay, size }, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/15 pointer-events-none"
          style={{ left: x, top: y }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 3, -3, 0],
          }}
          transition={{
            duration: 6,
            delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Icon size={size} strokeWidth={1.5} />
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-3xl mx-auto"
        style={{ y: textY }}
      >
        <motion.img
          src={renovareLogo}
          alt="RENOVARE"
          className="h-20 sm:h-24 md:h-32 lg:h-40 object-contain mx-auto mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />

        <motion.p
          className="font-heading text-xl md:text-2xl font-semibold text-foreground mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Your Campus Drip Exchange
        </motion.p>

        <motion.p
          className="font-body text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Swap, Rent & Sell fashion and accessories within your campus. Zero waste. Zero guilt.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Button
            size="lg"
            onClick={onGetStarted}
            className="bg-primary text-primary-foreground font-heading text-base px-8 hover:bg-renovare-red-hover transition-all hover:scale-[1.03] active:scale-[0.97] shadow-lg shadow-primary/20"
          >
            GET STARTED
            <ChevronDown className="ml-1 rotate-[-90deg]" size={16} />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => document.getElementById('modes')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-primary text-primary font-heading text-base px-8 hover:bg-primary/5 transition-all hover:scale-[1.03] active:scale-[0.97]"
          >
            WATCH HOW IT WORKS
          </Button>
        </motion.div>

        <motion.p
          className="font-body text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          Joined by 500+ students across India
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="text-primary/40" size={28} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
