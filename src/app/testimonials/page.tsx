'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import TestimonialCard from '@/components/TestimonialCard';
import { testimonials } from '@/data/testimonials';
import CTA from '@/components/CTA';

export default function TestimonialsPage() {
  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <section className="py-20 bg-indigo-900 text-white">
        <div className="container mx-auto text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold mb-8"
          >
            Stories of <span className="text-indigo-400">Change</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-indigo-100 max-w-3xl mx-auto font-light"
          >
            Hear from our students who have experienced the transformation firsthand.
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <TestimonialCard 
                  quote={testimonial.quote}
                  author={testimonial.author}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-2xl overflow-hidden relative border border-gray-100">
             <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                 <Image 
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" 
                    alt="Background" 
                    width={400}
                    height={300}
                    className="w-[400px] object-cover" 
                 />
             </div>
             <div className="relative z-10 text-center md:text-left max-w-3xl">
                <h2 className="text-4xl font-bold mb-8 text-gray-900 leading-tight">Join a Community of <span className="text-blue-600 italic">Achievers</span></h2>
                <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                  Our network of alumni is growing every day. We provide ongoing support and community events to help you stay on track with your New U journey.
                </p>
                <div className="flex flex-wrap items-center gap-6">
                   <div className="flex -space-x-4">
                      {[1,2,3,4].map(i => (
                          <div key={i} className="w-14 h-14 rounded-full border-4 border-white bg-gray-200 overflow-hidden relative">
                             <Image 
                                src={`https://i.pravatar.cc/150?u=${i}`} 
                                alt="user" 
                                fill
                                className="object-cover"
                             />
                          </div>
                      ))}
                      <div className="w-14 h-14 rounded-full border-4 border-white bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                         +50
                      </div>
                   </div>
                   <p className="text-gray-500 font-medium">Joined this month</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
