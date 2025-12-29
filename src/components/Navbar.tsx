'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Trainings', href: '/trainings' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      (scrolled || !isHomePage) 
        ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className={`text-2xl font-bold tracking-tight transition-colors ${
          (scrolled || !isHomePage) ? 'text-blue-900' : 'text-white'
        }`}>
          NEW U<span className={(scrolled || !isHomePage) ? 'text-blue-600' : 'text-blue-400'}> TRAINING</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={`font-semibold transition-colors hover:text-blue-500 ${
                (scrolled || !isHomePage) ? 'text-gray-700' : 'text-white/90'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            href="/enroll"
            className="bg-yellow-400 text-blue-900 px-6 py-2.5 rounded-full font-bold hover:bg-yellow-300 active:scale-95 transition-all shadow-md hover:shadow-lg"
          >
            Enroll Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden ${(scrolled || !isHomePage) ? 'text-gray-900' : 'text-white'}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-2xl overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col space-y-5">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className="text-gray-800 hover:text-blue-600 text-xl font-bold border-b border-gray-50 pb-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                href="/enroll"
                className="bg-yellow-400 text-blue-900 px-6 py-4 rounded-xl font-bold text-lg text-center shadow-md active:scale-95 transition-all"
                onClick={() => setIsOpen(false)}
              >
                Enroll Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
