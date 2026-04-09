import { motion } from 'motion/react';
import { Section } from '../components/Section';
import { initiatives } from '../data/mockData';
import { Button } from '../components/Button';
import { ArrowRight, Users, Target, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export const Initiatives = () => {
  return (
    <div className="pt-24">
      <Section title="Initiatives" subtitle="Transforming Lives" centered>
        <div className="space-y-40">
          {initiatives.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className={`grid lg:grid-cols-12 gap-20 items-center ${
                idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={cn("lg:col-span-6", idx % 2 !== 0 ? 'lg:order-2' : '')}>
                <div className="relative group">
                  <div className="rounded-[3rem] overflow-hidden soft-shadow border border-accent/10 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-accent/10 transition-all duration-700">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-auto aspect-[4/3] object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                      
                    />
                  </div>
                  <div className="absolute -bottom-8 -right-8 glass p-8 rounded-[2rem] soft-shadow border border-accent/20 hidden md:flex items-center gap-6">
                    <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
                      <Users size={28} />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">Impact</p>
                      <p className="text-primary font-serif text-lg font-medium">1,200+ Beneficiaries</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={cn("lg:col-span-6", idx % 2 !== 0 ? 'lg:order-1' : '')}>
                <h3 className="text-4xl md:text-6xl font-serif text-primary mb-8 font-medium leading-tight">{item.title}</h3>
                <p className="text-lg md:text-xl text-secondary-text leading-relaxed mb-12 font-light">
                  {item.fullDescription}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-accent/5 rounded-2xl flex items-center justify-center text-accent shrink-0">
                      <Target size={24} />
                    </div>
                    <div>
                      <h5 className="font-serif text-lg font-medium text-primary mb-2">Objective</h5>
                      <p className="text-sm text-secondary-text leading-relaxed">Sustainable economic growth for military spouses.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-accent/5 rounded-2xl flex items-center justify-center text-accent shrink-0">
                      <Heart size={24} />
                    </div>
                    <div>
                      <h5 className="font-serif text-lg font-medium text-primary mb-2">Focus</h5>
                      <p className="text-sm text-secondary-text leading-relaxed">Vocational training and mental health support.</p>
                    </div>
                  </div>
                </div>

                <Button asChild variant="outline">
                  <Link to={`/initiatives/${item.id}`} className="flex items-center gap-3">
                    Project Details <ArrowRight size={16} />
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
};
