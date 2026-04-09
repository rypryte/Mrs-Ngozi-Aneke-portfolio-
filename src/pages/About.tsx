import { motion } from 'motion/react';
import { Section } from '../components/Section';
import { CheckCircle2, Target, Eye, ShieldCheck, Users, Award } from 'lucide-react';

export const About = () => {
  return (
    <div className="">
      {/* Header Banner */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <img
          src={new URL('../assets/ngozi-aneke-500.jpg', import.meta.url).href}
          alt="About Banner"
          className="absolute inset-0 w-full h-full object-cover object-top grayscale-[20%]"
          
        />
        <div className="container-custom relative z-20 text-center text-white mt-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-accent font-medium tracking-[0.5em] uppercase text-sm md:text-base mb-6 block"
          >
            The Woman Behind the Vision
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 font-medium leading-tight"
          >
            A Legacy of <br />
            <span className="italic text-accent">Service</span>
          </motion.h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 160 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="h-1 bg-accent mx-auto mb-10" 
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Dedicated to empowering military families and building resilient communities through compassion and strategic initiatives.
          </motion.p>
        </div>
      </section>

      {/* Full Biography */}
      <Section>
        <div className="grid lg:grid-cols-12 gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="rounded-[3rem] overflow-hidden soft-shadow border-[1px] border-accent/10">
              <img
                src={new URL('../assets/ngozi-aneke-nafowa-speech.jpg', import.meta.url).href}
                alt="Ngozi Aneke Portrait"
                className="w-full aspect-[4/5] object-cover object-top grayscale-[10%] hover:grayscale-0 transition-all duration-1000"
                
              />
            </div>
            <div className="absolute -bottom-12 -right-12 glass p-12 rounded-[2.5rem] text-primary hidden md:block max-w-sm soft-shadow">
              <p className="text-xl font-serif italic leading-relaxed text-accent">
                "Leadership is not about being in charge. It is about taking care of those in your charge."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-10 text-lg md:text-xl text-secondary-text leading-relaxed font-light"
          >
            <h2 className="text-5xl font-serif text-primary mb-10 font-medium">A Journey of Service</h2>
            <p>
              Mrs. Ngozi Aneke is a distinguished leader, philanthropist, and advocate for social change. As the President of the Nigerian Air Force Officers' Wives Association (NAFOWA), she has dedicated her life to improving the welfare of military families and vulnerable populations across Nigeria.
            </p>
            <p>
              Her vision is centered on creating sustainable systems that empower women and youth to reach their full potential. She believes that compassion, when paired with strategic action, can transform entire communities.
            </p>
            <p>
              Under her guidance, NAFOWA has launched several groundbreaking initiatives, including Project Hope and the Health First Initiative, which have directly impacted thousands of lives. She is a firm believer in the power of education and vocational training as tools for economic liberation.
            </p>
            <p>
              Beyond her official duties, Mrs. Aneke is a mentor to many young women, encouraging them to break barriers and lead with integrity. Her work has been recognized with numerous awards for humanitarian service and leadership excellence.
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Vision & Mission */}
      <section className="py-24 bg-white/5 text-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white/5 p-12 rounded-[2.5rem] border border-white/10"
            >
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-8">
                <Eye size={32} className="text-white" />
              </div>
              <h3 className="text-3xl font-serif mb-6">Our Vision</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                To build a community where every woman and child in military families is empowered, healthy, and equipped with the tools to lead a dignified and productive life.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white/5 p-12 rounded-[2.5rem] border border-white/10"
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
                <Target size={32} className="text-accent" />
              </div>
              <h3 className="text-3xl font-serif mb-6">Our Mission</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                To provide sustainable support through education, vocational training, and healthcare advocacy, fostering resilience and self-reliance within our communities.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <Section title="Our Core Values" subtitle="The Foundation of Our Work" centered>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {[
            { title: 'Compassion', icon: Heart, desc: 'Leading with empathy in every action.' },
            { title: 'Integrity', icon: ShieldCheck, desc: 'Maintaining the highest ethical standards.' },
            { title: 'Empowerment', icon: Users, desc: 'Enabling others to achieve their best.' },
            { title: 'Excellence', icon: Award, desc: 'Striving for quality in all initiatives.' },
          ].map((value, idx) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center p-4 md:p-8 rounded-3xl bg-white/5 border border-white/10 shadow-sm hover:shadow-xl hover:shadow-accent/5 transition-all duration-500 hover:-translate-y-2 group"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-500">
                <value.icon className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h4 className="text-base md:text-xl font-serif font-bold mb-2 md:mb-3">{value.title}</h4>
              <p className="text-secondary-text text-xs md:text-sm">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section title="A Legacy of Service" subtitle="Milestones & Timeline">
        <div className="max-w-4xl mx-auto">
          {[
            { year: '2025', title: 'National Empowerment Summit', desc: 'Hosted the largest gathering of military wives to discuss economic sustainability.' },
            { year: '2025', title: 'Launch of Project Hope', desc: 'Initiated the flagship vocational training program across 5 major Air Force bases.' },
            { year: '2025', title: 'Health First Advocacy', desc: 'Successfully lobbied for improved maternal care facilities in barrack hospitals.' },
            { year: '2025', title: 'Assumption of Office', desc: 'Began tenure as President of NAFOWA with a vision for transformative leadership.' },
          ].map((item, idx) => (
            <div key={idx} className="flex gap-8 mb-12 last:mb-0 relative">
              {idx !== 3 && (
                <div className="absolute left-[31px] top-16 bottom-[-48px] w-0.5 bg-accent/20" />
              )}
              <div className="w-16 h-16 rounded-full bg-background border-2 border-accent flex items-center justify-center shrink-0 z-10">
                <span className="text-accent font-bold text-sm">{item.year}</span>
              </div>
              <div className="pt-2">
                <h4 className="text-2xl font-serif font-bold text-primary mb-2">{item.title}</h4>
                <p className="text-secondary-text text-lg">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

const Heart = ({ size, className }: { size: number; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);
