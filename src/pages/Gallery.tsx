import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from '../components/Section';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { GalleryItem } from '../types';

const galleryItems: GalleryItem[] = [
  { id: '1', url: new URL('../assets/health-first-initiative-2.jpg', import.meta.url).href, title: 'Health First Initiative', category: 'Health' },
  { id: '2', url: new URL('../assets/health-first-initiative-3.jpg', import.meta.url).href, title: 'Health First Initiative', category: 'Health' },
  { id: '3', url: new URL('../assets/health-first-initiative-4.jpg', import.meta.url).href, title: 'Health First Initiative', category: 'Health' },
  { id: '4', url: new URL('../assets/health-first-initiative.jpg', import.meta.url).href, title: 'Health First Initiative', category: 'Health' },
  { id: '5', url: new URL('../assets/meeting-with-stakeholders.jpg', import.meta.url).href, title: 'Meeting With Stakeholders', category: 'Meetings' },
  { id: '6', url: new URL('../assets/mr-and-mrs-aneke.jpg', import.meta.url).href, title: 'Mr And Mrs Aneke', category: 'Events' },
  { id: '7', url: new URL('../assets/nafowa-500.jpg', import.meta.url).href, title: 'NAFOWA', category: 'Events' },
  { id: '8', url: new URL('../assets/national-community-food-bank.jpg', import.meta.url).href, title: 'National Community Food Bank', category: 'Outreach' },
  { id: '9', url: new URL('../assets/ngozi-aneke-500-2.jpg.jpg', import.meta.url).href, title: 'Ngozi Aneke', category: 'Events' },
  { id: '10', url: new URL('../assets/ngozi-aneke-500-3.jpg', import.meta.url).href, title: 'Ngozi Aneke', category: 'Events' },
  { id: '11', url: new URL('../assets/ngozi-aneke-500.jpg', import.meta.url).href, title: 'Ngozi Aneke', category: 'Events' },
  { id: '12', url: new URL('../assets/ngozi-aneke-award-lagos.jpg', import.meta.url).href, title: 'Award Lagos', category: 'Awards' },
  { id: '13', url: new URL('../assets/ngozi-aneke-cas-award.jpg', import.meta.url).href, title: 'CAS Award', category: 'Awards' },
  { id: '14', url: new URL('../assets/ngozi-aneke-event.jpg', import.meta.url).href, title: 'Event', category: 'Events' },
  { id: '15', url: new URL('../assets/ngozi-aneke-gala-award-2.jpg', import.meta.url).href, title: 'Gala Award', category: 'Awards' },
  { id: '16', url: new URL('../assets/ngozi-aneke-gala-award.jpg', import.meta.url).href, title: 'Gala Award', category: 'Awards' },
  { id: '17', url: new URL('../assets/ngozi-aneke-give-to-gain-2.jpg', import.meta.url).href, title: 'Give To Gain', category: 'Outreach' },
  { id: '18', url: new URL('../assets/ngozi-aneke-give-to-gain-3.jpg.jpg', import.meta.url).href, title: 'Give To Gain', category: 'Outreach' },
  { id: '19', url: new URL('../assets/ngozi-aneke-give-to-gain.jpg', import.meta.url).href, title: 'Give To Gain', category: 'Outreach' },
  { id: '20', url: new URL('../assets/ngozi-aneke-gov-lagos.jpg', import.meta.url).href, title: 'Meeting with Gov Lagos', category: 'Meetings' },
  { id: '21', url: new URL('../assets/ngozi-aneke-gov-rivers.jpg', import.meta.url).href, title: 'Meeting with Gov Rivers', category: 'Meetings' },
  { id: '22', url: new URL('../assets/ngozi-aneke-live.jpg', import.meta.url).href, title: 'Live Event', category: 'Events' },
  { id: '23', url: new URL('../assets/ngozi-aneke-nafowa-2.jpg', import.meta.url).href, title: 'NAFOWA', category: 'Events' },
  { id: '24', url: new URL('../assets/ngozi-aneke-nafowa-3.jpg', import.meta.url).href, title: 'NAFOWA', category: 'Events' },
  { id: '25', url: new URL('../assets/ngozi-aneke-nafowa-speech.jpg', import.meta.url).href, title: 'NAFOWA Speech', category: 'Events' },
  { id: '26', url: new URL('../assets/ngozi-aneke-nafowa.jpg', import.meta.url).href, title: 'NAFOWA', category: 'Events' },
  { id: '27', url: new URL('../assets/ngozi-aneke-project-hope-2.jpg', import.meta.url).href, title: 'Project Hope', category: 'Outreach' },
  { id: '28', url: new URL('../assets/ngozi-aneke-project-hope.jpg', import.meta.url).href, title: 'Project Hope', category: 'Outreach' },
  { id: '29', url: new URL('../assets/ngozi-aneke-stakeholder.jpg', import.meta.url).href, title: 'Stakeholder Meeting', category: 'Meetings' },
  { id: '30', url: new URL('../assets/nigerianairforce_1259d18f06744f1b.jpg', import.meta.url).href, title: 'Nigerian Air Force', category: 'Events' }
];

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(galleryItems.map((item) => item.category))];

  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter((item) => item.category === filter);

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredItems.length);
    }
  };

  const handlePrev = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div className="pt-24">
      <Section title="Gallery" subtitle="Moments & Memories" centered>
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-6 mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-10 py-3 rounded-full text-[10px] uppercase tracking-[0.3em] font-semibold transition-all duration-500",
                filter === cat
                  ? 'bg-accent text-white shadow-xl shadow-accent/20 scale-105'
                  : 'bg-white/5 text-primary hover:bg-accent/10 border border-accent/20'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative group rounded-[2.5rem] overflow-hidden cursor-pointer break-inside-avoid soft-shadow border border-accent/10"
              onClick={() => setSelectedImage(idx)}
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-auto object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <Maximize2 className="text-accent mb-4" size={24} />
                  <h4 className="text-white font-serif text-2xl mb-1">{item.title}</h4>
                  <p className="text-accent/80 text-[10px] uppercase tracking-widest font-bold">{item.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
          >
            <button
              className="absolute top-8 right-8 text-white hover:text-accent transition-colors z-50"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </button>

            <button
              className="absolute left-4 md:left-8 text-white hover:text-accent transition-colors z-50"
              onClick={handlePrev}
            >
              <ChevronLeft size={48} />
            </button>

            <button
              className="absolute right-4 md:right-8 text-white hover:text-accent transition-colors z-50"
              onClick={handleNext}
            >
              <ChevronRight size={48} />
            </button>

            <motion.div
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative max-w-5xl w-full max-h-[80vh] flex flex-col items-center"
            >
              <img
                src={filteredItems[selectedImage].url}
                alt={filteredItems[selectedImage].title}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                
              />
              <div className="mt-8 text-center">
                <h3 className="text-white text-2xl font-serif mb-2">
                  {filteredItems[selectedImage].title}
                </h3>
                <p className="text-accent uppercase tracking-widest text-sm">
                  {filteredItems[selectedImage].category}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
