import React from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../utils/sound';

export const Button = ({
  children,
  onClick,
  variant = "primary", // "primary" | "secondary" | "danger" | "success" | "accent" | "outline"
  size = "md", // "sm" | "md" | "lg"
  fullWidth = false,
  className = "",
  disabled = false,
  type = "button",
  ...props
}) => {
  const baseStyle = "font-extrabold rounded-2xl flex items-center justify-center gap-2 transition-all transform active:translate-y-1 select-none disabled:opacity-50 disabled:pointer-events-none";

  const sizeStyles = {
    sm: "px-3.5 py-2 text-sm shadow-sm",
    md: "px-5 py-3 text-base shadow-md",
    lg: "px-7 py-4 text-lg md:text-xl shadow-lg",
  };

  const variantStyles = {
    primary: "bg-indigo-600 hover:bg-indigo-700 text-white border-b-4 border-indigo-800",
    secondary: "bg-blue-600 hover:bg-blue-700 text-white border-b-4 border-blue-800",
    danger: "bg-rose-600 hover:bg-rose-700 text-white border-b-4 border-rose-800",
    success: "bg-emerald-600 hover:bg-emerald-700 text-white border-b-4 border-emerald-800",
    accent: "bg-amber-400 hover:bg-amber-500 text-slate-900 border-b-4 border-amber-600",
    outline: "bg-white text-slate-700 border-2 border-slate-300 hover:bg-slate-50 border-b-4 border-slate-300",
  };

  const handleClick = (e) => {
    if (!disabled) {
      sound.playClick();
      if (onClick) onClick(e);
    }
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`${baseStyle} ${sizeStyles[size]} ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
