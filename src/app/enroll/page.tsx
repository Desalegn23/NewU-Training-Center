'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ArrowRight, User, Phone, BookOpen, Send } from 'lucide-react';
import { trainings } from '@/data/trainings';

export default function EnrollPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center bg-white px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-lg"
        >
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-10">
            <CheckCircle size={50} />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Enrollment Submitted!</h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Thank you for taking the first step towards becoming the New You. We have received your application and we will contact you shortly.
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className="px-10 py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:bg-gray-800 transition-all"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-gray-50 flex flex-col">
       {/* Hero Banner */}
       <section className="py-16 bg-blue-600 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
          <div className="container mx-auto px-6 relative z-10">
             <div className="max-w-3xl">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Start Your Transformation</h1>
                <p className="text-xl text-blue-100 font-light">
                   Fill in the form below to enroll in your preferred training program. No payment required today.
                </p>
             </div>
          </div>
       </section>

       {/* Form Section */}
       <section className="py-20 flex-grow">
          <div className="container mx-auto px-6">
             <div className="max-w-4xl mx-auto -mt-32 relative z-20">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-[3rem] shadow-2xl p-10 md:p-16 border border-gray-100"
                >
                   <form onSubmit={handleSubmit} className="space-y-10">
                      {/* Name */}
                      <div className="space-y-4">
                         <div className="flex items-center space-x-2 text-blue-600">
                            <User size={20} />
                            <label className="text-lg font-bold text-gray-900">Your Full Name</label>
                         </div>
                         <input 
                           required
                           type="text" 
                           placeholder="Enter your name"
                           className="w-full px-8 py-5 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-[1.5rem] outline-none transition-all text-lg"
                         />
                      </div>

                      {/* Phone */}
                      <div className="space-y-4">
                         <div className="flex items-center space-x-2 text-blue-600">
                            <Phone size={20} />
                            <label className="text-lg font-bold text-gray-900">Phone Number</label>
                         </div>
                         <input 
                           required
                           type="tel" 
                           placeholder="e.g., 0914825373"
                           className="w-full px-8 py-5 bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-[1.5rem] outline-none transition-all text-lg"
                         />
                      </div>

                      {/* Training Selection */}
                      <div className="space-y-4">
                         <div className="flex items-center space-x-2 text-blue-600">
                            <BookOpen size={20} />
                            <label className="text-lg font-bold text-gray-900">Select Training</label>
                         </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {trainings.map((t) => (
                               <label key={t.id} className="relative cursor-pointer group">
                                  <input type="radio" name="training" value={t.id} className="peer sr-only" required />
                                  <div className="p-5 rounded-2xl border-2 border-gray-100 bg-gray-50 peer-checked:border-blue-600 peer-checked:bg-blue-50 transition-all hover:bg-white hover:border-blue-100 h-full flex items-center">
                                     <span className="font-semibold text-gray-700 peer-checked:text-blue-900">{t.title}</span>
                                  </div>
                               </label>
                            ))}
                         </div>
                      </div>

                      <div className="pt-8">
                         <button 
                          type="submit"
                          className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-bold text-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30 flex items-center justify-center space-x-4 group transform hover:scale-[1.02]"
                         >
                            <span>Complete Enrollment</span>
                            <ArrowRight size={28} className="transform group-hover:translate-x-2 transition-transform" />
                         </button>
                         <p className="text-center text-gray-500 mt-6 font-medium">
                            <Send size={16} className="inline mr-2" />
                            We will contact you shortly after submission.
                         </p>
                      </div>
                   </form>
                </motion.div>
             </div>
          </div>
       </section>

       {/* Trust indicators */}
       <section className="pb-24">
          <div className="container mx-auto px-6 flex flex-wrap justify-center gap-12 opacity-40 grayscale">
             <div className="flex items-center space-x-2 font-bold text-2xl">New U</div>
             <div className="flex items-center space-x-2 font-bold text-2xl italic">Empower</div>
             <div className="flex items-center space-x-2 font-bold text-2xl">Growth</div>
             <div className="flex items-center space-x-2 font-bold text-2xl">Mindset</div>
          </div>
       </section>
    </div>
  );
}
