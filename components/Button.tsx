import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  children, 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95";
  
  const variants = {
    primary: "bg-brand-blue text-white hover:bg-[#0077ED] shadow-[0_4px_14px_0_rgba(0,113,227,0.39)] hover:shadow-[0_6px_20px_rgba(0,113,227,0.23)]",
    secondary: "bg-brand-black text-white hover:bg-gray-800 shadow-lg",
    outline: "border border-brand-black/20 text-brand-black hover:border-brand-black hover:bg-brand-black hover:text-white",
    ghost: "text-brand-black hover:bg-gray-100",
    white: "bg-white text-brand-black hover:bg-gray-50 shadow-lg",
  };

  const sizes = {
    sm: "h-9 px-5 text-xs rounded-full uppercase tracking-wider",
    md: "h-12 px-8 text-sm rounded-full",
    lg: "h-14 px-10 text-base rounded-full",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};