import React from 'react';
import { motion } from 'motion/react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className, onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(16, 185, 129, 0.2)' }}
      onClick={onClick}
      className={`bg-[#1a0b2e]/40 backdrop-blur-md border border-emerald-500/10 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 ${className} ${onClick ? 'cursor-pointer' : ''}`}
    >
      {children}
    </motion.div>
  );
};
