import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background text-white pt-24 pb-12 border-t border-white/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-4 group">
              <div className="h-14 w-14 rounded-full overflow-hidden bg-white/5 border border-white/10 p-1 shadow-xl">
                <img 
                  src={new URL('../assets/ngozi-aneke-logo.png', import.meta.url).href} 
                  alt="Mrs Ngozi Aneke" 
                  className="h-full w-full object-contain object-top opacity-90 scale-110" 
                  
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold tracking-tighter">NGOZI ANEKE</span>
                <span className="text-[10px] tracking-[0.2em] text-accent uppercase font-medium">
                  President, NAFOWA
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-light">
              Dedicated to the empowerment of women and youth in military communities through sustainable initiatives and compassionate leadership.
            </p>
            <div className="flex space-x-5">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-500"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Achievements', 'Initiatives', 'Gallery', 'Media'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-accent transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Initiatives</h4>
            <ul className="space-y-4">
              {['Project Hope', 'Health First', 'Youth Empowerment', 'Widows Support'].map((item) => (
                <li key={item}>
                  <Link
                    to="/initiatives"
                    className="text-gray-400 hover:text-accent transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400 text-sm">
                <MapPin size={18} className="text-accent shrink-0" />
                <span>NAFOWA Headquarters, Abuja, Nigeria</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <Phone size={18} className="text-accent shrink-0" />
                <span>+234 (0) 800 000 0000</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-sm">
                <Mail size={18} className="text-accent shrink-0" />
                <span>info@ngozi-aneke.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500 text-xs">
            © {currentYear} Mrs. Ngozi Aneke. All rights reserved.
          </p>
          <div className="flex space-x-6 text-gray-500 text-xs">
            <a href="#" className="hover:text-accent">Privacy Policy</a>
            <a href="#" className="hover:text-accent">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
