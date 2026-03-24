import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Star, ShieldCheck, Waves, Palmtree, Utensils } from 'lucide-react';

interface Room {
  id: number;
  name: string;
  type: string;
  price: number;
  description: string;
  image_url: string;
  rating: number;
}

export default function Home() {
  const [rooms, setRooms] = React.useState<Room[]>([]);
  const [filteredRooms, setFilteredRooms] = React.useState<Room[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState('All');

  React.useEffect(() => {
    fetch('/api/rooms')
      .then(res => res.json())
      .then(data => {
        setRooms(data);
        setFilteredRooms(data);
        setLoading(false);
      });
  }, []);

  React.useEffect(() => {
    if (filter === 'All') {
      setFilteredRooms(rooms);
    } else {
      setFilteredRooms(rooms.filter(r => r.type === filter));
    }
  }, [filter, rooms]);

  return (
    <div className="bg-white">
      {/* Hero Section - Advanced Editorial Style */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80" 
            alt="BAID HOTEL Mohammedia" 
            className="w-full h-screen object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-4 mb-6"
            >
              <div className="h-[1px] w-12 bg-[#C5A059]"></div>
              <span className="text-[#C5A059] uppercase tracking-[0.4em] text-sm font-bold">The City of Flowers</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-serif text-white mb-8 leading-[0.9]"
            >
              BAID <br />
              <span className="text-[#C5A059]">HOTEL</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-300 font-light mb-10 max-w-xl leading-relaxed"
            >
              Discover an oasis of coastal elegance where the Atlantic meets Moroccan heritage. Your sanctuary of refinement awaits.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/rooms" className="bg-[#C5A059] text-[#0A192F] px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-white transition-all">
                Book Your Stay
              </Link>
              <Link to="/city-explorer" className="border border-white/30 text-white px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all">
                Explore The City
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent mx-auto"></div>
        </div>
      </section>

      {/* Discover Mohammedia Section */}
      <section className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80" 
                alt="Mohammedia Coast" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#0A192F] p-8 rounded-2xl hidden md:block">
              <h3 className="text-[#C5A059] font-serif text-2xl mb-4">The City of Flowers</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Known for its lush gardens and pristine beaches, Mohammedia offers a unique blend of industrial heritage and coastal luxury.
              </p>
            </div>
          </div>
          
          <div>
            <span className="text-[#C5A059] uppercase tracking-widest text-sm font-bold mb-4 block">Destination</span>
            <h2 className="text-5xl font-serif text-[#0A192F] mb-8">A Coastal Masterpiece</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Nestled between Casablanca and Rabat, BAID HOTEL Mohammedia stands as a beacon of luxury. Whether you're here for the Royal Golf, the Marina, or the golden sands of Sablettes, we provide the perfect vantage point.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <Waves className="h-6 w-6 text-[#C5A059]" />
                <div>
                  <h4 className="font-bold text-[#0A192F]">Beach Access</h4>
                  <p className="text-sm text-gray-500">Private access to Sablettes.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Palmtree className="h-6 w-6 text-[#C5A059]" />
                <div>
                  <h4 className="font-bold text-[#0A192F]">Royal Golf</h4>
                  <p className="text-sm text-gray-500">5 minutes from the green.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Section - Featured Only */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-5xl font-serif text-[#0A192F] mb-4">Signature Suites</h2>
            <p className="text-gray-500">A glimpse into our exclusive collection of sanctuaries.</p>
          </div>
          
          <Link 
            to="/rooms"
            className="text-[#C5A059] font-bold uppercase tracking-widest text-xs border-b border-[#C5A059] pb-2 hover:text-[#0A192F] hover:border-[#0A192F] transition-all"
          >
            View All Accommodations
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#C5A059]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {rooms.slice(0, 2).map((room) => (
              <motion.div 
                key={room.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="group relative"
              >
                <Link to={`/room/${room.id}`}>
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 relative">
                    <img 
                      src={room.image_url} 
                      alt={room.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#0A192F]">
                      {room.type}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-serif text-[#0A192F] mb-2 group-hover:text-[#C5A059] transition-colors">{room.name}</h3>
                      <div className="flex items-center space-x-4 text-gray-400 text-sm">
                        <div className="flex items-center space-x-1"><Star className="h-4 w-4 text-[#C5A059]" /> <span>{room.rating}</span></div>
                        <span>•</span>
                        <span>Luxury Amenities</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-[#0A192F]">${room.price}</span>
                      <span className="text-gray-400 text-[10px] block uppercase tracking-widest">Starting from</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Amenities / Experience Section */}
      <section className="bg-[#0A192F] py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">The Experience</span>
            <h2 className="text-5xl font-serif text-white">Beyond Accommodation</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 p-10 rounded-2xl border border-white/10 hover:border-[#C5A059]/50 transition-all group">
              <Utensils className="h-10 w-10 text-[#C5A059] mb-8 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-serif text-white mb-4">Le Zellige Dining</h4>
              <p className="text-gray-400 text-sm leading-relaxed">Authentic Moroccan flavors reimagined by world-class chefs. A culinary journey through the Maghreb.</p>
            </div>
            <div className="bg-white/5 p-10 rounded-2xl border border-white/10 hover:border-[#C5A059]/50 transition-all group">
              <Waves className="h-10 w-10 text-[#C5A059] mb-8 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-serif text-white mb-4">Atlantic Spa</h4>
              <p className="text-gray-400 text-sm leading-relaxed">Traditional Hammam rituals combined with modern wellness treatments for ultimate rejuvenation.</p>
            </div>
            <div className="bg-white/5 p-10 rounded-2xl border border-white/10 hover:border-[#C5A059]/50 transition-all group">
              <MapPin className="h-10 w-10 text-[#C5A059] mb-8 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-serif text-white mb-4">Concierge Elite</h4>
              <p className="text-gray-400 text-sm leading-relaxed">Private yacht charters, golf bookings, and exclusive tours of Mohammedia's hidden gems.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
