'use client';

import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

interface ValueCardProps {
  title: string;
  description: string;
  iconName: string;
}

const ValueCard: React.FC<ValueCardProps> = ({ title, description, iconName }) => {
  // @ts-ignore
  const Icon = LucideIcons[iconName] || LucideIcons.Star;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="flex flex-col items-center text-center p-6"
    >
      <div className="w-16 h-16 bg-gradient-to-tr from-blue-100 to-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-6 shadow-inner">
        <Icon size={32} />
      </div>
      <h4 className="text-xl font-bold text-gray-900 mb-2">{title}</h4>
      <p className="text-gray-600">
        {description}
      </p>
    </motion.div>
  );
};

export default ValueCard;
