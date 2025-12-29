'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageSquare, Send, PhoneCall } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="container mx-auto text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-8"
          >
            Get in <span className="text-blue-600">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Have questions about our programs or want to book a session? We&apos;d love to hear from you.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Info Cards */}
            <div className="lg:col-span-4 space-y-6">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-6"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
                  <MapPin size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Our Location</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Jibruk – Enda Michael<br />Ethiopia
                  </p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-6"
              >
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shrink-0">
                  <Phone size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Phone</h3>
                  <p className="text-gray-600 leading-relaxed">
                    0914825373
                  </p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-6"
              >
                <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0">
                  <MessageSquare size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
                  <p className="text-gray-600 leading-relaxed">
                    desta.newutraining@gmail.com
                  </p>
                </div>
              </motion.div>

              {/* WhatsApp Button */}
              <a 
                href="https://wa.me/251914825373" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-3 w-full p-6 bg-green-600 text-white rounded-3xl font-bold text-lg hover:bg-green-700 transition-all shadow-lg hover:shadow-green-200"
              >
                <PhoneCall size={24} />
                <span>WhatsApp Call / Message</span>
              </a>
            </div>

            {/* Form */}
            <div className="lg:col-span-8">
              <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-xl shadow-blue-900/5 border border-gray-100">
                <h3 className="text-3xl font-bold mb-10 text-gray-900">Send us a message</h3>
                <form className="space-y-8">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                         <label className="text-sm font-bold text-gray-700 ml-1">Your Name</label>
                         <input 
                           type="text" 
                           placeholder="John Doe"
                           className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all"
                         />
                      </div>
                      <div className="space-y-3">
                         <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                         <input 
                           type="tel" 
                           placeholder="0912 345 678"
                           className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all"
                         />
                      </div>
                   </div>
                   <div className="space-y-3">
                      <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                      <textarea 
                        rows={6}
                        placeholder="How can we help you?"
                        className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all resize-none"
                      ></textarea>
                   </div>
                   <button 
                    type="button"
                    className="flex items-center justify-center space-x-3 px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200 group"
                   >
                     <span>Send Message</span>
                     <Send size={20} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                   </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
