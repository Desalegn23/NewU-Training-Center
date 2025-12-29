'use client';

import React from 'react';
import { motion } from 'framer-motion';
import TrainingCard from '@/components/TrainingCard';
import { trainings } from '@/data/trainings';
import CTA from '@/components/CTA';

export default function TrainingsPage() {
  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-6xl font-extrabold mb-8"
          >
            Our <span className="text-blue-400">Programs</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-light"
          >
            Comprehensive trainings designed to transition you from the Old U to the New U through mindset and skill development.
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {trainings.map((training, index) => (
              <motion.div
                key={training.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <TrainingCard 
                  id={training.id}
                  title={training.title}
                  description={training.description}
                  iconName={training.icon}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8 italic">&quot;Every youth needs NEW U.&quot;</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our programs are designed for students, teachers, aspiring entrepreneurs, and any young person looking for more clarity and direction in their life.
          </p>
        </div>
      </section>

      <CTA />
    </div>
  );
}
