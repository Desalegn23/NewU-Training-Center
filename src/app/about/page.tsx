'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Eye, Users } from 'lucide-react';
import ValueCard from '@/components/ValueCard';
import { values } from '@/data/values';
import CTA from '@/components/CTA';

export default function AboutPage() {
  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-8"
          >
            About <span className="text-blue-600">New U</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            We are dedicated to building a generation with strong character, empowered thinking, and the courage to lead change.
          </motion.p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-8 text-gray-900">Empowering the Future Leaders</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                New You Training Center builds confident, skilled, and purpose-driven youth through mindset, life skills, and entrepreneurship training. 
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed font-bold italic">
                A PLACE WHERE YOU MEET PASSION, CONNECTION, AND COMMISSION.
              </p>
            </motion.div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6 pt-12">
                <div className="bg-blue-600 p-8 rounded-3xl text-white shadow-xl shadow-blue-500/20">
                   <h3 className="text-3xl font-bold mb-2">5+</h3>
                   <p className="text-blue-100 italic">Core Values</p>
                </div>
                <div className="bg-gray-100 p-8 rounded-3xl">
                   <h3 className="text-3xl font-bold mb-2">8+</h3>
                   <p className="text-gray-500">Unique Programs</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-blue-50 p-8 rounded-3xl">
                   <h3 className="text-3xl font-bold mb-2 text-blue-900">100%</h3>
                   <p className="text-blue-700">Dedication</p>
                </div>
                <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-500/20">
                   <h3 className="text-3xl font-bold mb-2">Empower</h3>
                   <p className="text-indigo-100 italic">Our Mission</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-white rounded-full scale-150" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white rounded-full" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white/10 backdrop-blur-lg p-12 rounded-[2.5rem] border border-white/20"
            >
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-8">
                <Eye size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
              <p className="text-xl text-blue-100 leading-relaxed">
                To raise a generation of empowered, disciplined, and innovative young people who create a better future for themselves and their communities.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white/10 backdrop-blur-lg p-12 rounded-[2.5rem] border border-white/20"
            >
              <div className="w-16 h-16 bg-indigo-500 rounded-2xl flex items-center justify-center mb-8">
                <Target size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-xl text-indigo-100 leading-relaxed">
                To provide practical, high-impact trainings that transform attitudes, unlock potential, and build strong life and career foundations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Our Core Values</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {values.map((v) => (
              <ValueCard key={v.title} {...v} iconName={v.icon} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
