import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Shirt, Footprints, ShoppingBag, Gem, Watch, Glasses, Crown, Ribbon } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Shirt, Footprints, ShoppingBag, Gem, Watch, Glasses, Crown, Ribbon,
};

const categories = [
  { name: 'Clothing', icon: 'Shirt' },
  { name: 'Footwear', icon: 'Footprints' },
  { name: 'Bags & Backpacks', icon: 'ShoppingBag' },
  { name: 'Jewelry', icon: 'Gem' },
  { name: 'Watches', icon: 'Watch' },
  { name: 'Eyewear', icon: 'Glasses' },
  { name: 'Hats & Caps', icon: 'Crown' },
  { name: 'Scarves & Accessories', icon: 'Ribbon' },
];

const CategoriesSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <section ref={ref} className="py-20 md:py-28 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Everything You Wear. Everything You Love.
        </motion.h2>
        <div className="rangoli-divider w-24 mx-auto mb-12" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            return (
              <motion.div
                key={cat.name}
                className="group relative bg-card border border-border rounded-lg p-6 md:p-8 text-center cursor-pointer transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Icon
                  size={48}
                  className="mx-auto mb-4 text-muted-foreground group-hover:text-primary transition-colors duration-300"
                  strokeWidth={1.5}
                />
                <p className="font-heading text-sm md:text-base font-semibold text-foreground">
                  {cat.name}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
