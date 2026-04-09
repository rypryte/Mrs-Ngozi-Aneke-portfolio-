import { motion } from 'motion/react';
import { Section } from '../components/Section';
import { Mail, Phone, MapPin, Send, MessageSquare, Globe } from 'lucide-react';
import { Button } from '../components/Button';

export const Contact = () => {
  return (
    <div className="pt-24">
      <Section title="Get In Touch" subtitle="Contact Us" centered>
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white/5 p-10 rounded-[2rem] border border-white/10 shadow-sm space-y-8">
              <h3 className="text-2xl font-serif text-primary mb-6">Contact Information</h3>
              
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-primary mb-1">Office Address</h5>
                  <p className="text-secondary-text">NAFOWA Headquarters, Air Force Base, Abuja, Nigeria.</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-primary mb-1">Phone Number</h5>
                  <p className="text-secondary-text">+234 (0) 800 000 0000</p>
                  <p className="text-secondary-text">+234 (0) 900 000 0000</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-primary mb-1">Email Address</h5>
                  <p className="text-secondary-text">info@ngozi-aneke.com</p>
                  <p className="text-secondary-text">contact@nafowa.org</p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <h5 className="font-bold text-primary mb-4">Follow Us</h5>
                <div className="flex gap-4">
                  {[Globe, MessageSquare, Send].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all"
                    >
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white/5 p-10 md:p-16 rounded-[2.5rem] border border-white/10 shadow-xl">
              <h3 className="text-3xl font-serif text-primary mb-8">Send a Message</h3>
              <form className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-primary ml-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-xl bg-white/10 border border-transparent focus:border-accent focus:bg-background outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-primary ml-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-xl bg-white/10 border border-transparent focus:border-accent focus:bg-background outline-none transition-all"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-primary ml-1">Subject</label>
                  <input
                    type="text"
                    placeholder="How can we help?"
                    className="w-full px-6 py-4 rounded-xl bg-white/10 border border-transparent focus:border-accent focus:bg-background outline-none transition-all"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-primary ml-1">Message</label>
                  <textarea
                    rows={6}
                    placeholder="Write your message here..."
                    className="w-full px-6 py-4 rounded-xl bg-white/10 border border-transparent focus:border-accent focus:bg-background outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <div className="md:col-span-2 pt-4">
                  <Button size="lg" className="w-full md:w-auto">
                    Send Message
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Section>

      {/* Map Placeholder */}
      <section className="h-[500px] bg-background relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center bg-white/5">
           <div className="text-center">
             <MapPin size={48} className="text-accent mx-auto mb-4" />
             <p className="text-secondary-text font-medium">Interactive Map Integration</p>
             <p className="text-sm text-gray-400">Abuja, Nigeria</p>
           </div>
        </div>
      </section>
    </div>
  );
};
