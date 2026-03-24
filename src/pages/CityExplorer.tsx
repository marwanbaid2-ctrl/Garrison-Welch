import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Camera, Waves, Palmtree, Utensils, Info, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CityExplorer() {
  const attractions = [
    {
      title: "The Royal Golf of Mohammedia",
      description: "A legendary 18-hole course nestled between the Atlantic and lush gardens. One of the most prestigious golfing destinations in Morocco.",
      image: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=800&q=80",
      icon: <Palmtree className="h-6 w-6" />
    },
    {
      title: "Sablettes Beach",
      description: "Golden sands and crystal clear waters. Perfect for surfing, sunbathing, or a sunset stroll along the Atlantic coast.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      icon: <Waves className="h-6 w-6" />
    },
    {
      title: "The Marina",
      description: "A vibrant hub for yachting enthusiasts and seafood lovers. Enjoy fresh Atlantic catches while watching the boats come in.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
      icon: <Utensils className="h-6 w-6" />
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1920&q=80" 
            alt="Mohammedia City" 
            className="w-full h-full object-cover brightness-[0.5]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center space-x-4 mb-6"
          >
            <div className="h-[1px] w-12 bg-[#C5A059]"></div>
            <span className="text-[#C5A059] uppercase tracking-[0.4em] text-sm font-bold">Discover Mohammedia</span>
            <div className="h-[1px] w-12 bg-[#C5A059]"></div>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-serif text-white mb-8"
          >
            The City of <span className="text-[#C5A059]">Flowers</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed"
          >
            A harmonious blend of Atlantic charm and botanical beauty. Explore the hidden gems of Morocco's most elegant coastal city.
          </motion.p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#C5A059] uppercase tracking-widest text-sm font-bold mb-4 block">About the City</span>
            <h2 className="text-5xl font-serif text-[#0A192F] mb-8">Where Heritage Meets the Horizon</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Mohammedia, formerly known as Fedala, is a city that captures the essence of Moroccan transformation. Located just 25km from Casablanca, it offers a peaceful retreat from the metropolitan bustle.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Known as the "City of Flowers" due to its lush parks and gardens, it is also a city of sport and leisure, boasting world-class golf courses and a thriving marina.
            </p>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-[#C5A059]" />
                <span className="font-bold text-[#0A192F]">Casablanca-Settat</span>
              </div>
              <div className="flex items-center space-x-2">
                <Info className="h-5 w-5 text-[#C5A059]" />
                <span className="font-bold text-[#0A192F]">Pop. ~200,000</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80" alt="Garden" className="rounded-2xl h-64 w-full object-cover mt-12 shadow-xl" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80" alt="Beach" className="rounded-2xl h-64 w-full object-cover shadow-xl" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Attractions Grid */}
      <section className="bg-[#F8F9FA] py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-[#0A192F] mb-4">Must-Visit Landmarks</h2>
            <p className="text-gray-500">Curated experiences for the discerning traveler.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {attractions.map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group"
              >
                <div className="h-64 overflow-hidden relative">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-white/90 p-3 rounded-full text-[#C5A059]">
                    {item.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-serif text-[#0A192F] mb-4">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-[#0A192F] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-serif text-white mb-8">Ready to Experience Mohammedia?</h2>
          <p className="text-gray-400 mb-12 max-w-xl mx-auto">Your sanctuary at BAID HOTEL is the perfect starting point for your coastal adventure.</p>
          <div className="flex justify-center space-x-6">
            <Link to="/rooms" className="bg-[#C5A059] text-[#0A192F] px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-white transition-all flex items-center space-x-2">
              <span>Book Your Stay</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
