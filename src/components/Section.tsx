import React from 'react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  title?: string;
  subtitle?: string;
  centered?: boolean;
}

export const Section = ({
  children,
  className,
  id,
  title,
  subtitle,
  centered = false,
}: SectionProps) => {
  return (
    <section id={id} className={cn('section-padding', className)}>
      <div className="container-custom">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={cn('mb-16 md:mb-24', centered ? 'text-center' : 'text-left')}
          >
            {subtitle && (
              <span className="text-accent font-medium tracking-[0.4em] uppercase text-[10px] md:text-xs mb-6 block">
                {subtitle}
              </span>
            )}
            {title && (
              <h2 className="text-4xl md:text-6xl font-serif text-primary leading-[1.1] font-medium">
                {title}
              </h2>
            )}
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className={cn('h-[1px] bg-accent/40 mt-10', centered ? 'mx-auto' : 'mr-auto')} 
            />
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
};
