import { motion } from 'motion/react';
import { Award, Users, Heart, ArrowRight } from 'lucide-react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { achievements, initiatives, testimonials } from '../data/mockData';
import { Link } from 'react-router-dom';
import { Counter } from '../components/Counter';
import { cn } from '../lib/utils';

export const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-background pt-48 pb-20">
        <div className="container-custom grid lg:grid-cols-12 gap-16 items-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <span className="text-accent font-medium tracking-[0.5em] uppercase text-[10px] md:text-xs mb-8 block">
              Visionary Leader & Advocate
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-serif text-primary leading-[1.1] mb-10 font-medium">
              Mrs. Ngozi <br />
              <span className="italic text-accent/90 text-7xl md:text-9xl lg:text-7xl xl:text-8xl 2xl:text-9xl block mt-2">Aneke</span>
            </h1>
            <p className="text-lg md:text-xl text-secondary-text max-w-xl mb-12 leading-relaxed font-light mx-auto lg:mx-0">
              President of NAFOWA, dedicated to empowering military families and building resilient communities through compassion and strategic initiatives.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              <Button size="lg" asChild>
                <Link to="/about" className="flex items-center gap-3">
                  The Journey <ArrowRight size={16} />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/initiatives">Initiatives</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group max-w-[450px] lg:max-w-none w-full mt-20 lg:mt-16">
              <div className="bg-accent/5 rounded-[3rem] soft-shadow border border-accent/10 relative z-10 overflow-hidden aspect-[4/5] md:aspect-[3/4] pt-16">
                <img
                  src={new URL('../assets/ngozi-aneke-portrait.png', import.meta.url).href}
                  alt="Mrs Ngozi Aneke Portrait"
                  className="w-full h-full object-cover object-top drop-shadow-2xl transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-accent/20 rounded-tr-[3rem] -z-10" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-accent/20 rounded-bl-[3rem] -z-10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/[0.03] rounded-full blur-[100px] -z-20" />
            </div>
          </motion.div>
        </div>
        
        {/* Background Texture */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/[0.01] -skew-x-12 translate-x-1/4" />
      </section>

      {/* About Preview */}
      <Section
        subtitle="The President's Vision"
        title="Leading with Heart and Purpose"
      >
        <div className="grid lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-7 space-y-8 text-lg md:text-xl text-secondary-text leading-relaxed font-light">
            <p>
              As the President of the Nigerian Air Force Officers' Wives Association (NAFOWA), Mrs. Ngozi Aneke has redefined the role of leadership in military support organizations.
            </p>
            <p>
              Her tenure is marked by a deep commitment to the welfare of women, children, and the less privileged. She believes that a strong military is built on the foundation of strong, supported families.
            </p>
            <div className="pt-8">
              <Link to="/about" className="text-accent font-medium flex items-center gap-3 hover:gap-5 transition-all tracking-widest uppercase text-xs">
                Read Full Biography <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6 mt-12">
                <div className="bg-white/5 p-10 rounded-[2.5rem] soft-shadow border border-accent/10 text-center group hover:border-accent/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-accent/5">
                  <Award className="mx-auto text-accent mb-6" size={32} />
                  <h4 className="text-4xl font-serif font-medium text-primary mb-2">
                    <Counter value={15} />+
                  </h4>
                  <p className="text-[10px] text-secondary-text uppercase tracking-[0.2em]">Awards</p>
                </div>
                <div className="bg-accent p-10 rounded-[2.5rem] soft-shadow text-center text-white group hover:bg-accent/90 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-accent/20">
                  <Users className="mx-auto text-white mb-6" size={32} />
                  <h4 className="text-4xl font-serif font-medium mb-2">
                    <Counter value={10} />k+
                  </h4>
                  <p className="text-[10px] text-white/80 uppercase tracking-[0.2em]">Lives Impacted</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-accent p-10 rounded-[2.5rem] soft-shadow text-center text-white group hover:bg-accent/90 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-accent/20">
                  <Heart className="mx-auto text-white mb-6" size={32} />
                  <h4 className="text-4xl font-serif font-medium mb-2">
                    <Counter value={50} />+
                  </h4>
                  <p className="text-[10px] text-white/80 uppercase tracking-[0.2em]">Projects</p>
                </div>
                <div className="rounded-[2.5rem] overflow-hidden h-64 soft-shadow border border-accent/10 group hover:-translate-y-2 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5">
                  <img
                    src={new URL('../assets/ngozi-aneke-live.jpg', import.meta.url).href}
                    alt="Mrs Ngozi Aneke in Action"
                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Initiatives Carousel Preview */}
      <section className="bg-white/5 py-24 text-white overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-accent font-medium tracking-widest uppercase text-sm mb-4 block">
                Transformative Action
              </span>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                Empowering Communities <br />
                <span className="italic text-accent">One Initiative at a Time</span>
              </h2>
            </div>
            <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black" asChild>
              <Link to="/initiatives">View All Programs</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initiatives.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-accent/50 transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif mb-4 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 mb-6 line-clamp-2">
                    {item.shortDescription}
                  </p>
                  <Link to={`/initiatives`} className="inline-flex items-center gap-2 text-accent font-medium">
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Grid */}
      <Section
        subtitle="Milestones"
        title="A Legacy of Excellence"
        centered
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 p-10 rounded-3xl border border-white/10 shadow-sm hover:shadow-xl transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                <Award size={32} />
              </div>
              <span className="text-accent font-bold text-sm mb-2 block">{achievement.date}</span>
              <h3 className="text-2xl font-serif text-primary mb-4">{achievement.title}</h3>
              <p className="text-secondary-text leading-relaxed">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Gallery Preview */}
      <section className="py-24 bg-background">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Moments in Focus</h2>
            <p className="text-secondary-text max-w-2xl mx-auto">
              A visual journey through our various outreach programs, ceremonies, and community engagements.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { id: '1', url: new URL('../assets/health-first-initiative-2.jpg', import.meta.url).href, title: 'Health First Initiative' },
              { id: '2', url: new URL('../assets/meeting-with-stakeholders.jpg', import.meta.url).href, title: 'Meeting With Stakeholders' },
              { id: '3', url: new URL('../assets/national-community-food-bank.jpg', import.meta.url).href, title: 'National Community Food Bank' },
              { id: '4', url: new URL('../assets/ngozi-aneke-award-lagos.jpg', import.meta.url).href, title: 'Award Lagos' }
            ].map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "relative rounded-2xl overflow-hidden group cursor-pointer",
                  idx === 0 ? "md:col-span-2 md:row-span-2" : ""
                )}
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover aspect-square group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <p className="text-white font-serif text-lg">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" asChild>
              <Link to="/gallery">View Full Gallery</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-accent font-medium tracking-widest uppercase text-sm mb-6 block">
              Voices of Impact
            </span>
            <div className="relative">
              <span className="text-9xl font-serif text-accent/10 absolute -top-12 -left-8 select-none">“</span>
              <div className="space-y-8">
                {testimonials.slice(0, 1).map((t) => (
                  <div key={t.id}>
                    <p className="text-2xl md:text-3xl font-serif text-primary leading-relaxed italic mb-10">
                      {t.content}
                    </p>
                    <div className="flex flex-col items-center">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-20 h-20 rounded-full object-cover mb-4 border-2 border-accent p-1"
                        
                      />
                      <h5 className="text-xl font-serif font-bold text-primary">{t.name}</h5>
                      <p className="text-accent text-sm uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-background -z-10" />
        <div className="container-custom relative">
          <div className="bg-accent rounded-[3rem] p-12 md:p-24 text-center text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-4xl md:text-6xl font-serif mb-8">
                Join Us in Making a <br />
                <span className="italic">Difference</span>
              </h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-12">
                Whether you want to partner with us, support our initiatives, or learn more about our work, we would love to hear from you.
              </p>
              <Button size="lg" className="bg-white text-accent hover:bg-black hover:text-white" asChild>
                <Link to="/contact">Get In Touch Today</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};
