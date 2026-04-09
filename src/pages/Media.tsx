import { motion } from 'motion/react';
import { Section } from '../components/Section';
import { newsArticles } from '../data/mockData';
import { Calendar, Tag, ArrowRight, Play, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import foodBankImg from '../assets/national-community-food-bank.jpg';

export const Media = () => {
  return (
    <div className="pt-24">
      <Section title="Media & News" subtitle="Latest Updates" centered>
        {/* Featured Article */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[3rem] overflow-hidden mb-20 group cursor-pointer"
        >
          <div className="aspect-[21/9] w-full">
            <img
              src={foodBankImg}
              alt="Featured News"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent flex flex-col justify-end p-8 md:p-16">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-6">
                <span className="px-4 py-1 bg-accent text-white text-xs font-bold uppercase tracking-widest rounded-full">Featured</span>
                <span className="text-white/70 text-sm flex items-center gap-2">
                  <Calendar size={14} /> April 7, 2026
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 leading-tight">
                NAFOWA PRESIDENT ATTENDS LAUNCH OF COMMUNITY FOOD BANK TRUST FUND IN ABUJA
              </h2>
              <p className="text-white/80 text-lg mb-8 line-clamp-2">
                The National President of the Nigerian Air Force Officers' Wives Association (NAFOWA), Mrs. Ngozi Aneke, on Thursday...
              </p>
              <Link to="#" className="inline-flex items-center gap-2 text-accent font-bold hover:gap-4 transition-all">
                Read Full Story <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 rounded-3xl overflow-hidden border border-white/10 shadow-sm hover:shadow-xl transition-all duration-500 group"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-accent/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-4">
                  <Calendar size={14} /> {article.date}
                </div>
                <h3 className="text-xl font-serif text-primary mb-4 group-hover:text-accent transition-colors">
                  {article.title}
                </h3>
                <p className="text-secondary-text text-sm mb-6 line-clamp-3">
                  {article.excerpt}
                </p>
                <Link to="#" className="inline-flex items-center gap-2 text-accent font-bold text-sm">
                  Read More <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Video Gallery</h2>
            <p className="text-secondary-text">Watch our impact stories and event highlights.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative aspect-video rounded-3xl overflow-hidden group bg-black/5">
              <iframe 
                src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fweb.facebook.com%2Freel%2F1646033716851833&show_text=false" 
                className="absolute top-0 left-0 w-full h-full"
                style={{ border: 'none', overflow: 'hidden' }} 
                scrolling="no" 
                frameBorder="0" 
                allowFullScreen={true} 
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                <h4 className="text-white font-serif text-xl">World Autism Awareness Day</h4>
              </div>
            </div>
            
            <div className="relative aspect-video rounded-3xl overflow-hidden group bg-black/5">
              <iframe 
                src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fweb.facebook.com%2Freel%2F1947409182861962&show_text=false" 
                className="absolute top-0 left-0 w-full h-full"
                style={{ border: 'none', overflow: 'hidden' }} 
                scrolling="no" 
                frameBorder="0" 
                allowFullScreen={true} 
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              ></iframe>
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                <h4 className="text-white font-serif text-xl">NAFOWA Medical & Humanitarian Outreach</h4>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};
