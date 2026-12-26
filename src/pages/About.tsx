import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useScrollAnimation, useCountUp } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Trash2, Droplets, Globe, Mountain, School, Rocket, GraduationCap, Users, Shirt } from 'lucide-react';
import Footer from '@/components/landing/Footer';
import renovareLogo from '@/assets/renovare-logo.png';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 flex items-center h-16">
          <button onClick={() => navigate(-1)} className="p-1 mr-3"><ArrowLeft size={20} /></button>
          <button onClick={() => navigate('/')}><img src={renovareLogo} alt="RENOVARE" className="h-7 object-contain" /></button>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-[70vh] flex items-center justify-center px-4 relative overflow-hidden kolam-pattern jali-pattern">
        <motion.div className="text-center max-w-3xl relative z-10" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-primary mb-4 leading-tight">We're Done With Fast Fashion</h1>
          <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto">RENOVARE was born from a campus closet crisis — and a planet in pain.</p>
        </motion.div>
      </section>

      {/* Problem Stats */}
      <ProblemSection />

      {/* Our Story */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-5xl grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Our Story</h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              Our founder saw a campus full of students buying new outfits every week — and throwing them away just as fast. Closets full. Planet empty. We asked: what if your campus became a fashion ecosystem?
            </p>
            <blockquote className="border-l-4 border-primary pl-4 py-2">
              <p className="font-display text-xl text-primary italic leading-relaxed">
                "One swap saves 2,700 litres of water. Imagine a million swaps."
              </p>
            </blockquote>
          </motion.div>
          <motion.div className="aspect-square bg-card border border-border rounded-lg flex items-center justify-center" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Shirt size={80} className="text-primary/20" strokeWidth={1} />
          </motion.div>
        </div>
      </section>

      {/* Why Campus */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">Why Campus?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: School, title: 'Trust is Built-in', desc: 'Same campus = real people. Verified students only.' },
              { icon: Rocket, title: 'Network Effects', desc: 'More students = more items. The ecosystem grows with every signup.' },
              { icon: GraduationCap, title: 'Gen Z Leads Change', desc: 'Students drive sustainability. The movement starts on campus.' },
            ].map((item, i) => (
              <motion.div key={i} className="bg-background border border-border rounded-lg p-6 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <item.icon size={32} className="mx-auto mb-3 text-primary" strokeWidth={1.5} />
                <h3 className="font-heading text-base font-bold text-foreground mb-2">{item.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">The Road Ahead</h2>
          <div className="space-y-8">
            {[
              { year: '2026', milestone: '3 Campuses', desc: 'Launch pilot at DU, IIT Bombay, and Christ University' },
              { year: '2027', milestone: '50 Campuses', desc: 'Expand to top universities across India' },
              { year: '2028', milestone: 'National', desc: 'Available at every college in India' },
              { year: '2029', milestone: 'Southeast Asia', desc: 'Expand to universities across the region' },
            ].map((item, i) => (
              <motion.div key={i} className="flex gap-6 items-start" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="w-16 text-center flex-shrink-0">
                  <span className="font-accent text-2xl text-primary">{item.year}</span>
                </div>
                <div className="w-px bg-primary/20 flex-shrink-0 self-stretch" />
                <div className="pb-4">
                  <h3 className="font-heading text-base font-bold text-foreground">{item.milestone}</h3>
                  <p className="font-body text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-2">Built by Drip Droppers</h2>
          <div className="rangoli-divider w-24 mx-auto mb-12" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Karan Malhotra', role: 'CEO & Founder', quote: '"Fashion should circulate, not accumulate."' },
              { name: 'Meera Nair', role: 'Head of Design', quote: '"Every pixel should tell a story."' },
              { name: 'Aditya Singh', role: 'Lead Engineer', quote: '"Building the future, one swap at a time."' },
              { name: 'Riya Kapoor', role: 'Community Lead', quote: '"Campus is where change begins."' },
            ].map((member, i) => (
              <motion.div key={i} className="text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Users size={28} className="text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-sm font-bold text-foreground">{member.name}</h3>
                <p className="font-body text-xs text-muted-foreground mb-1">{member.role}</p>
                <p className="font-body text-[10px] text-muted-foreground italic">{member.quote}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4" style={{ background: 'linear-gradient(135deg, hsl(353 82% 50%), hsl(351 85% 42%))' }}>
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">Ready to RENOVARE Your Wardrobe?</h2>
          <Button size="lg" className="bg-white text-primary font-heading text-base hover:bg-white/90 transition-all hover:scale-[1.03] active:scale-[0.97]" onClick={() => navigate('/')}>
            JOIN NOW — IT'S FREE
            <ArrowRight size={16} className="ml-1" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

function ProblemSection() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const stats = [
    { icon: Trash2, value: 92, suffix: 'B', label: 'garments produced yearly — 30% never worn' },
    { icon: Droplets, value: 2700, suffix: 'L', label: 'of water per cotton T-shirt' },
    { icon: Globe, value: 10, suffix: '%', label: 'of global carbon emissions from fashion' },
    { icon: Mountain, value: 85, suffix: '%', label: 'of all textiles end up in landfills' },
  ];

  return (
    <section ref={ref} className="py-20 px-4" style={{ background: 'hsl(345 75% 6%)' }}>
      <div className="container mx-auto max-w-5xl">
        <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">The Numbers Are Brutal</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => {
            const count = useCountUp(s.value, 2000, isVisible);
            return (
              <motion.div key={i} className="text-center p-4 rounded-lg border border-white/10" initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.12 }}>
                <s.icon size={28} className="mx-auto mb-3 text-primary" strokeWidth={1.5} />
                <p className="font-accent text-4xl text-white">{count}{s.suffix}</p>
                <p className="font-body text-xs text-white/50 mt-2">{s.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
