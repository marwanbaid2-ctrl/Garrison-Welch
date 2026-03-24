import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Star, Filter, Search, SlidersHorizontal } from 'lucide-react';

interface Room {
  id: number;
  name: string;
  type: string;
  price: number;
  description: string;
  image_url: string;
  rating: number;
}

export default function Rooms() {
  const [rooms, setRooms] = React.useState<Room[]>([]);
  const [filteredRooms, setFilteredRooms] = React.useState<Room[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState('All');
  const [search, setSearch] = React.useState('');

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
    let result = rooms;
    if (filter !== 'All') {
      result = result.filter(r => r.type === filter);
    }
    if (search) {
      result = result.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));
    }
    setFilteredRooms(result);
  }, [filter, search, rooms]);

  return (
    <div className="bg-white pt-24 min-h-screen">
      {/* Header */}
      <div className="bg-[#0A192F] py-20 text-center">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[#C5A059] uppercase tracking-[0.4em] text-xs font-bold mb-4 block"
        >
          Accommodations
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-serif text-white mb-6"
        >
          Our Signature Suites
        </motion.h1>
        <p className="text-gray-400 max-w-2xl mx-auto px-4">
          From oceanfront pavilions to royal suites, discover the perfect sanctuary for your stay in Mohammedia.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-gray-100 pb-12">
          <div className="flex flex-wrap justify-center gap-2">
            {['All', 'Presidential', 'Villa', 'Deluxe', 'Executive'].map((t) => (
              <button 
                key={t}
                onClick={() => setFilter(t)}
                className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${filter === t ? 'bg-[#0A192F] text-[#C5A059]' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
              >
                {t}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search rooms..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-full text-sm outline-none focus:ring-2 focus:ring-[#C5A059]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex justify-center py-40">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#C5A059]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 py-12">
            {filteredRooms.length > 0 ? filteredRooms.map((room) => (
              <motion.div 
                key={room.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="group"
              >
                <Link to={`/room/${room.id}`}>
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 relative">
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
                      <span className="text-gray-400 text-[10px] block uppercase tracking-widest">per night</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )) : (
              <div className="col-span-full text-center py-20 text-gray-400">
                No rooms found matching your criteria.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
