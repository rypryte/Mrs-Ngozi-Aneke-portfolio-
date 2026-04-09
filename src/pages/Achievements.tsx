import { motion } from 'motion/react';
import { Section } from '../components/Section';
import { achievements } from '../data/mockData';
import { Award, Calendar, ExternalLink } from 'lucide-react';

export const Achievements = () => {
  return (
    <div className="pt-24">
      <Section title="Achievements" subtitle="A Legacy of Excellence" centered>
        {/* Featured Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 rounded-[3rem] p-8 md:p-16 mb-20 text-white overflow-hidden relative"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent border border-accent/30 text-sm font-bold mb-6">
                <Award size={16} /> Featured Achievement
              </div>
              <h2 className="text-4xl md:text-5xl font-serif mb-6">National Humanitarian Award 2026</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Recognized for outstanding contributions to the welfare of military families and the successful implementation of nationwide empowerment programs that have reached over 10,000 beneficiaries.
              </p>
              <div className="flex items-center gap-4 text-sm text-accent font-bold uppercase tracking-widest">
                <Calendar size={18} /> January 2026
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
              <img
                src={new URL('../assets/ngozi-aneke-award-lagos.jpg', import.meta.url).href}
                alt="Award Ceremony"
                className="w-full h-auto"
                
              />
            </div>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </motion.div>

        {/* Grid of Achievements */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 rounded-3xl p-8 border border-white/10 shadow-sm hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white group-hover:scale-110 transition-all duration-500">
                <Award size={28} />
              </div>
              <span className="text-accent font-bold text-sm mb-2 block">{item.date}</span>
              <h3 className="text-2xl font-serif text-primary mb-4">{item.title}</h3>
              <p className="text-secondary-text mb-6">{item.description}</p>
              <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Official Recognition</span>
                <ExternalLink size={16} className="text-gray-300 group-hover:text-accent transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
};
