import { motion } from 'framer-motion';
import { useScrollAnimation, useCountUp } from '@/hooks/useScrollAnimation';
import { Droplets, Globe, Shirt, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const stats = [
  { icon: Droplets, value: 2700000, label: 'Litres of Water Saved', suffix: '', prefix: '' },
  { icon: Globe, value: 450, label: 'Tonnes CO₂ Avoided', suffix: 'K kg', prefix: '' },
  { icon: Shirt, value: 12000, label: 'Items Exchanged', suffix: '+', prefix: '' },
];

const ImpactSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section
      ref={ref}
      className="py-20 md:py-28 px-4 relative overflow-hidden jali-pattern"
      style={{ background: 'hsl(345 75% 6%)' }}
    >
      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.h2
          className="font-heading text-3xl md:text-4xl font-bold text-white text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Real Impact. Real Numbers.
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-12">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="text-center p-6 rounded-lg border border-white/10 bg-white/[0.03]"
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <Icon size={32} className="mx-auto mb-4 text-primary" strokeWidth={1.5} />
                <CountUpNumber value={stat.value} started={isVisible} suffix={stat.suffix} />
                <p className="font-body text-white/60 text-sm mt-2">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          className="font-body text-white/50 text-center max-w-2xl mx-auto text-sm mb-8"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          Every swap saves 2,700 litres of water and 3kg of CO₂. You're not just trading clothes — you're saving the planet.
        </motion.p>

        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <Button
            variant="outline"
            size="lg"
            className="border-white text-white bg-transparent hover:bg-white hover:text-primary font-heading transition-all hover:scale-[1.03] active:scale-[0.97]"
          >
            Join the Movement
            <ArrowRight size={16} className="ml-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

function CountUpNumber({ value, started, suffix }: { value: number; started: boolean; suffix: string }) {
  const count = useCountUp(value, 2000, started);

  const formatted = value >= 1000000
    ? (count / 1000000).toFixed(1) + ' Million'
    : count >= 1000
    ? (count / 1000).toFixed(count >= 10000 ? 0 : 1) + (suffix || 'K')
    : count.toString();

  return (
    <p className="font-accent text-4xl md:text-5xl text-white tracking-wide">
      {formatted}
    </p>
  );
}

export default ImpactSection;
