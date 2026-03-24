import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message. Our concierge team will contact you shortly.');
  };

  return (
    <div className="bg-white pt-24">
      {/* Header */}
      <div className="bg-[#0A192F] py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1920&q=80" className="w-full h-full object-cover" alt="Mohammedia" />
        </div>
        <div className="relative z-10">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#C5A059] uppercase tracking-[0.4em] text-xs font-bold mb-4 block"
          >
            Get In Touch
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif text-white mb-6"
          >
            Contact BAID HOTEL
          </motion.h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Contact Info */}
        <div>
          <h2 className="text-4xl font-serif text-[#0A192F] mb-8">Visit Our Coastal Sanctuary</h2>
          <p className="text-gray-600 mb-12 text-lg leading-relaxed">
            Whether you have a question about our suites, need assistance with a reservation, or want to plan a special event in Mohammedia, our team is here to provide world-class service.
          </p>

          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="bg-[#F8F9FA] p-4 rounded-xl text-[#C5A059]">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-[#0A192F] mb-1">Our Address</h4>
                <p className="text-gray-500">Boulevard Moulay Youssef, Mohammedia 28800, Morocco</p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="bg-[#F8F9FA] p-4 rounded-xl text-[#C5A059]">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-[#0A192F] mb-1">Phone Number</h4>
                <p className="text-gray-500">+212 523 321 000</p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="bg-[#F8F9FA] p-4 rounded-xl text-[#C5A059]">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-[#0A192F] mb-1">Email Address</h4>
                <p className="text-gray-500">concierge@baid-hotel.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="bg-[#F8F9FA] p-4 rounded-xl text-[#C5A059]">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-[#0A192F] mb-1">Working Hours</h4>
                <p className="text-gray-500">Concierge: 24/7 | Spa: 09:00 - 21:00</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-[#F8F9FA] p-12 rounded-3xl border border-gray-100 shadow-xl">
          <h3 className="text-2xl font-serif text-[#0A192F] mb-8">Send Us a Message</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                <input type="text" required className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                <input type="email" required className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Subject</label>
              <input type="text" required className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Message</label>
              <textarea rows={5} required className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059] resize-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-[#0A192F] text-[#C5A059] py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-[#152A4A] transition-all flex items-center justify-center space-x-2">
              <span>Send Message</span>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
