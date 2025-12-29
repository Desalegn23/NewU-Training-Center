'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white pt-20">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 shadow-2xl rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 shadow-2xl rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs md:text-sm font-bold mb-6 uppercase tracking-wider">
            Empowering the Next Generation
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight leading-[1.1]">
            From the <span className="text-blue-400">Old U</span>,<br />
            to the <span className="relative inline-block">
              New U
              <span className="absolute bottom-1 left-0 w-full h-2 md:h-3 bg-yellow-400/80 -z-10 rounded-full" />
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-yellow-400 uppercase tracking-[0.4em] font-black mb-6">
            Mindset • Skills • Opportunity
          </p>
          <div className="space-y-1 mb-10 max-w-2xl mx-auto">
            <p className="text-lg md:text-2xl text-blue-50 font-medium italic">
              Confidence. Purpose. Growth.
            </p>
            <p className="text-base md:text-lg text-blue-100/80 leading-relaxed">
              Equipping youth with the mental tools and practical skills <br className="hidden md:block" /> needed to build a successful future.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link 
              href="/enroll"
              className="w-full sm:w-auto px-10 py-4 bg-yellow-400 text-blue-950 rounded-xl font-black text-lg hover:bg-yellow-300 active:scale-95 transition-all shadow-xl hover:shadow-yellow-400/20 flex items-center justify-center group"
            >
              Enroll Now
              <ArrowRight size={22} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/trainings"
              className="w-full sm:w-auto px-10 py-4 bg-transparent border-2 border-white/20 hover:border-white/60 text-white rounded-xl font-bold text-lg hover:bg-white/5 active:scale-95 transition-all flex items-center justify-center"
            >
              View Trainings
            </Link>
          </div>

          <div className="pt-4 flex items-center justify-center space-x-6 text-blue-200/60 font-semibold text-sm">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-blue-900 bg-blue-800 flex items-center justify-center text-[10px] overflow-hidden relative">
                  <Image 
                    src={`https://i.pravatar.cc/100?u=${i}`} 
                    alt="Student" 
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <span>100+ Students Transformed</span>
          </div>
        </motion.div>
      </div>

      {/* Decorative Wave Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.86,40.35,163.31,85.43,321.39,56.44Z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
