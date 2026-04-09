import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { initiatives } from '../data/mockData';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { ArrowLeft, CheckCircle2, Users, Target, Heart, Calendar } from 'lucide-react';

export const ProgramDetails = () => {
  const { id } = useParams();
  const initiative = initiatives.find((item) => item.id === id);

  if (!initiative) {
    return (
      <div className="pt-32 text-center h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-serif mb-4">Program Not Found</h2>
        <Button asChild>
          <Link to="/initiatives">Back to Initiatives</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-24">
      {/* Hero Banner */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-background/60 z-10" />
        <img
          src={initiative.image}
          alt={initiative.title}
          className="absolute inset-0 w-full h-full object-cover"
          
        />
        <div className="container-custom relative z-20 text-white">
          <Link to="/initiatives" className="inline-flex items-center gap-2 text-accent font-bold mb-8 hover:gap-4 transition-all">
            <ArrowLeft size={20} /> Back to Initiatives
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif mb-6"
          >
            {initiative.title}
          </motion.h1>
          <div className="flex flex-wrap gap-6 text-sm uppercase tracking-widest font-bold">
            <span className="flex items-center gap-2"><Users size={18} className="text-accent" /> {initiative.beneficiaries}</span>
            <span className="flex items-center gap-2"><Calendar size={18} className="text-accent" /> Ongoing Initiative</span>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-serif text-primary mb-6">Overview</h2>
              <p className="text-lg text-secondary-text leading-relaxed">
                {initiative.fullDescription}
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-serif text-primary mb-6">Objectives</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {initiative.objectives.map((obj, i) => (
                  <div key={i} className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/10 shadow-sm">
                    <CheckCircle2 className="text-accent shrink-0" size={24} />
                    <p className="text-secondary-text font-medium">{obj}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-serif text-primary mb-6">Impact & Results</h2>
              <div className="bg-accent/5 p-10 rounded-3xl border border-accent/20">
                <p className="text-xl font-serif text-primary italic leading-relaxed">
                  "{initiative.impact}"
                </p>
              </div>
            </div>

            {initiative.gallery && (
              <div>
                <h2 className="text-3xl font-serif text-primary mb-6">Project Gallery</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {initiative.gallery.map((img, i) => (
                    <div key={i} className="rounded-xl overflow-hidden aspect-square">
                      <img
                        src={img}
                        alt={`Gallery ${i}`}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                        
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-8">
              <div className="bg-white/5 text-white p-10 rounded-[2.5rem] shadow-xl border border-white/10">
                <h3 className="text-2xl font-serif mb-6">Quick Facts</h3>
                <ul className="space-y-6">
                  <li className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-accent">
                      <Target size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Category</p>
                      <p className="font-medium">Social Empowerment</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-accent">
                      <Users size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Beneficiaries</p>
                      <p className="font-medium">{initiative.beneficiaries}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-accent">
                      <Heart size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Status</p>
                      <p className="font-medium">Active Program</p>
                    </div>
                  </li>
                </ul>
                <div className="mt-10 pt-10 border-t border-white/10">
                  <p className="text-sm text-gray-400 mb-6">Interested in supporting this specific project?</p>
                  <Button className="w-full" asChild>
                    <Link to="/contact">Partner With Us</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};
