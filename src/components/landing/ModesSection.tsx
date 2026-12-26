import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowRightLeft, CalendarClock, BadgeDollarSign, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const modes = [
  {
    title: 'SWAP',
    subtitle: 'Exchange for Free',
    description: 'List what you have. Claim what you love. Use Swap Credits — no money needed.',
    icon: ArrowRightLeft,
    color: 'primary',
    borderColor: 'border-l-primary',
    textColor: 'text-primary',
    bgHover: 'hover:bg-primary/[0.03]',
    btnClass: 'bg-primary text-primary-foreground hover:bg-renovare-red-hover',
    cta: 'Explore Swaps',
    link: '/swap',
  },
  {
    title: 'RENT',
    subtitle: 'Borrow for 3–7 Days',
    description: 'Need something for a party, wedding, or event? Rent it from a fellow student for ₹50–₹500.',
    icon: CalendarClock,
    color: 'gold',
    borderColor: 'border-l-renovare-gold',
    textColor: 'text-renovare-gold',
    bgHover: 'hover:bg-renovare-gold/[0.03]',
    btnClass: 'bg-renovare-gold text-foreground hover:bg-renovare-gold/90',
    cta: 'Browse Rentals',
    link: '/rent',
  },
  {
    title: 'SELL',
    subtitle: 'Quick Cash',
    description: "Clear your closet. Earn real money. Your unused drip listed at 70–90% below retail.",
    icon: BadgeDollarSign,
    color: 'green',
    borderColor: 'border-l-renovare-green',
    textColor: 'text-renovare-green',
    bgHover: 'hover:bg-renovare-green/[0.03]',
    btnClass: 'bg-renovare-green text-primary-foreground hover:bg-renovare-green-dark',
    cta: 'Start Selling',
    link: '/sell',
  },
];

const ModesSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <section ref={ref} id="modes" className="py-20 md:py-28 px-4 bg-card/50">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Choose How You Want to Play
        </motion.h2>
        <div className="rangoli-divider w-24 mx-auto mb-12" />

        <div className="flex flex-col gap-5">
          {modes.map((mode, i) => {
            const Icon = mode.icon;
            return (
              <motion.div
                key={mode.title}
                className={`relative bg-background border border-border border-l-4 ${mode.borderColor} rounded-lg p-6 md:p-8 transition-all duration-300 ${mode.bgHover} hover:shadow-md hover:-translate-y-0.5 cursor-pointer`}
                initial={{ opacity: 0, x: -30 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                  <div className="flex items-center gap-4 md:min-w-[200px]">
                    <Icon size={36} className={mode.textColor} strokeWidth={1.5} />
                    <div>
                      <h3 className={`font-accent text-3xl md:text-4xl ${mode.textColor} tracking-wider`}>
                        {mode.title}
                      </h3>
                      <p className="font-heading text-sm font-semibold text-foreground">{mode.subtitle}</p>
                    </div>
                  </div>
                  <p className="font-body text-muted-foreground flex-1 text-sm md:text-base">
                    {mode.description}
                  </p>
                  <Button
                    className={`${mode.btnClass} font-heading text-sm whitespace-nowrap transition-all hover:scale-[1.03] active:scale-[0.97] self-start md:self-center`}
                  >
                    {mode.cta}
                    <ArrowRight size={14} className="ml-1" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ModesSection;
