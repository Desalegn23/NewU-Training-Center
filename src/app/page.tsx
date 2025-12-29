'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import Hero from '@/components/Hero';
import TrainingCard from '@/components/TrainingCard';
import ValueCard from '@/components/ValueCard';
import TestimonialCard from '@/components/TestimonialCard';
import CTA from '@/components/CTA';
import { trainings } from '@/data/trainings';
import { values } from '@/data/values';
import { testimonials } from '@/data/testimonials';

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 leading-tight">
                Empowering Youth to Shape Their <span className="text-blue-600">Own Future</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                New You Training Center builds confident, skilled, and purpose-driven youth through mindset, life skills, and entrepreneurship training. We believe in providing a place where you meet passion, connection, and commission.
              </p>
              <ul className="space-y-4 mb-10">
                {['Mindset Transformation', 'Practical Life Skills', 'Entrepreneurship Focus'].map((item) => (
                  <li key={item} className="flex items-center text-gray-700 font-medium">
                    <CheckCircle2 className="text-blue-600 mr-3" size={24} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link 
                href="/about"
                className="inline-flex items-center text-blue-600 font-bold text-lg hover:underline transition-all"
              >
                Learn More About Us
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square bg-blue-50 rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
                {/* Image Placeholder */}
                <div className="w-full h-full bg-gradient-to-tr from-blue-200 to-indigo-100 flex items-center justify-center p-12">
                   <Image 
                    src="https://images.unsplash.com/photo-1523240715632-167bb309ea83?q=80&w=2070&auto=format&fit=crop" 
                    alt="Youth Empowerment" 
                    width={800}
                    height={800}
                    className="w-full h-full object-cover rounded-2xl shadow-xl"
                    priority
                  />
                </div>
              </div>
              {/* Floating element */}
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-2xl z-20 hidden md:block border border-gray-100">
                <p className="text-4xl font-bold text-blue-600 mb-1">100%</p>
                <p className="text-gray-600 font-medium">Student Growth</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trainings Preview */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Our Core Trainings</h2>
            <p className="text-xl text-gray-600">
              Transformative programs designed to equip you with the mental tools and practical skills needed for success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainings.slice(0, 3).map((training) => (
              <TrainingCard 
                key={training.id}
                id={training.id}
                title={training.title}
                description={training.description}
                iconName={training.icon}
              />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link 
              href="/trainings"
              className="inline-flex items-center px-8 py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg overflow-hidden group"
            >
              View All Trainings
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Core Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide every training and every success story at New U.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {values.map((value) => (
              <ValueCard 
                key={value.title}
                title={value.title}
                description={value.description}
                iconName={value.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-blue-50/50">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">What Our Students Say</h2>
            <p className="text-xl text-gray-600">
              Real stories from youth who have embarked on their journey from the Old U to the New U.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.slice(0, 2).map((testimonial, idx) => (
              <TestimonialCard 
                key={idx}
                quote={testimonial.quote}
                author={testimonial.author}
              />
            ))}
          </div>
          
          <div className="mt-12 text-center">
             <Link 
              href="/testimonials"
              className="text-blue-600 font-bold hover:underline"
            >
              Read More Testimonials
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
