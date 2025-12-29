'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

interface TrainingCardProps {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

const TrainingCard: React.FC<TrainingCardProps> = ({ id, title, description, iconName }) => {
  // @ts-ignore
  const Icon = LucideIcons[iconName] || LucideIcons.Book;

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all h-full flex flex-col"
    >
      <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
        <Icon size={30} />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-600 mb-8 flex-grow leading-relaxed">
        {description}
      </p>
      <Link 
        href="/enroll" 
        className="text-blue-600 font-bold flex items-center group hover:text-blue-800"
      >
        Enroll Now
        <LucideIcons.ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
};

export default TrainingCard;
