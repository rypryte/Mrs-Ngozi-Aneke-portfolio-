import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Button } from './Button';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Achievements', path: '/achievements' },
  { name: 'Initiatives', path: '/initiatives' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Media', path: '/media' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-700',
        scrolled ? 'glass py-3 shadow-sm' : 'glass lg:bg-transparent lg:border-transparent py-4 lg:py-6'
      )}
    >
      <div className="container-custom flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4 group transition-transform duration-300 hover:scale-105">
          <div className="h-20 w-20 shrink-0 aspect-square rounded-full overflow-hidden border-[3px] border-accent/40 bg-accent/5 p-1 shadow-xl shadow-accent/10">
            <img 
              src={new URL('../assets/ngozi-aneke-logo.png', import.meta.url).href} 
              alt="Mrs Ngozi Aneke" 
              className="h-full w-full object-contain object-top scale-110" 
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-serif font-medium tracking-tighter text-primary group-hover:text-accent transition-colors duration-500 whitespace-nowrap">
              NGOZI ANEKE
            </span>
            <span className="text-[8px] md:text-[9px] tracking-[0.3em] text-accent uppercase font-semibold whitespace-nowrap">
              President, NAFOWA
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-6 xl:space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-[9px] xl:text-[10px] font-medium tracking-[0.2em] uppercase transition-all duration-500 hover:text-accent relative group',
                location.pathname === link.path ? 'text-accent' : 'text-primary'
              )}
            >
              {link.name}
              <span className={cn(
                'absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all duration-500 group-hover:w-full',
                location.pathname === link.path ? 'w-full' : ''
              )} />
            </Link>
          ))}
          <div className="flex items-center pl-6 xl:pl-10 border-l border-accent/10">
            <Button variant="primary" size="sm" asChild>
              <Link to="/contact">Contact</Link>
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center lg:hidden">
          <button
            className="text-primary p-2 hover:text-accent transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-background/70 backdrop-blur-xl z-40 lg:hidden flex flex-col pt-24 px-6 pointer-events-auto"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    'text-xl md:text-2xl font-serif flex items-center justify-between group',
                    location.pathname === link.path ? 'text-accent' : 'text-primary'
                  )}
                >
                  {link.name}
                  <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity text-accent" />
                </Link>
              ))}
            </div>
            <div className="mt-auto mb-12">
              <Button className="w-full" asChild>
                <Link to="/contact">Contact Me</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
