import React from 'react';
import { cn } from '../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  asChild?: boolean;
  className?: string;
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  className,
  asChild,
  children,
  ...props
}: ButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-full transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed tracking-widest uppercase font-medium hover:-translate-y-1 active:translate-y-0 active:scale-95';
  
  const variantStyles = {
    primary: 'bg-accent text-white hover:bg-accent/90 hover-gold-glow shadow-lg shadow-accent/20',
    secondary: 'bg-white text-black hover:bg-white/90 shadow-lg shadow-white/10',
    outline: 'border border-accent/30 text-accent hover:bg-accent hover:text-white hover:border-accent',
    ghost: 'text-primary hover:bg-accent/5',
  };

  const sizeStyles = {
    sm: 'px-6 py-2.5 text-[10px]',
    md: 'px-10 py-4 text-xs',
    lg: 'px-14 py-5 text-sm',
  };

  // Simple implementation of asChild for this demo
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<any>, {
      className: cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className,
        (children.props as any).className
      ),
    });
  }

  return (
    <button
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
