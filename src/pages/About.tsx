import React from 'react';
import { motion } from 'motion/react';
import { Palmtree, Waves, Star, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white pt-24">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80" 
            alt="BAID HOTEL Mohammedia" 
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#C5A059] uppercase tracking-[0.4em] text-xs font-bold mb-4 block"
          >
            Our Legacy
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif text-white"
          >
            The BAID HOTEL Story
          </motion.h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
          <div>
            <h2 className="text-4xl font-serif text-[#0A192F] mb-8">Coastal Elegance Since 1998</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              BAID HOTEL Mohammedia was born from a vision to create a sanctuary that honors the rich heritage of Morocco's "City of Flowers" while providing a level of luxury that rivals the world's finest resorts.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Located on the pristine shores of the Atlantic, our hotel has become a landmark of refinement, attracting travelers who seek the perfect balance between industrial modernity and natural beauty.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-bold text-[#C5A059] mb-2">25+</h4>
                <p className="text-sm text-gray-500 uppercase tracking-widest">Years of Excellence</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-[#C5A059] mb-2">150k</h4>
                <p className="text-sm text-gray-500 uppercase tracking-widest">Happy Guests</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" className="rounded-2xl shadow-xl mt-12" alt="Hotel Interior" />
            <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" className="rounded-2xl shadow-xl" alt="Hotel Exterior" />
          </div>
        </div>

        {/* Values */}
        <div className="bg-[#F8F9FA] rounded-3xl p-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-[#0A192F]">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md text-[#C5A059]">
                <Star className="h-10 w-10" />
              </div>
              <h4 className="text-xl font-serif mb-4">Uncompromising Quality</h4>
              <p className="text-gray-500 text-sm">From the linens in our suites to the ingredients in our kitchen, we never settle for second best.</p>
            </div>
            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md text-[#C5A059]">
                <ShieldCheck className="h-10 w-10" />
              </div>
              <h4 className="text-xl font-serif mb-4">Authentic Hospitality</h4>
              <p className="text-gray-500 text-sm">We believe in the Moroccan tradition of welcoming guests with open arms and genuine warmth.</p>
            </div>
            <div className="text-center">
              <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md text-[#C5A059]">
                <Waves className="h-10 w-10" />
              </div>
              <h4 className="text-xl font-serif mb-4">Environmental Care</h4>
              <p className="text-gray-500 text-sm">We are committed to preserving the beauty of Mohammedia's coastline for future generations.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
