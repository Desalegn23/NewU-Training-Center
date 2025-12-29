'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author }) => {
  return (
    <motion.div
      className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-blue-900/5 relative overflow-hidden h-full border border-gray-50"
    >
      <div className="absolute top-0 right-0 p-8 text-blue-100">
        <Quote size={80} />
      </div>
      <div className="relative z-10">
        <p className="text-2xl italic text-gray-800 font-medium mb-8 leading-relaxed">
          &quot;{quote}&quot;
        </p>
        <div className="flex items-center">
          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {author[0]}
          </div>
          <div className="ml-4">
            <p className="font-bold text-gray-900">{author}</p>
            <p className="text-blue-600 text-sm font-medium">Verified Student</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
