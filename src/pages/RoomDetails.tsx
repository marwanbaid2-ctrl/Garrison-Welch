import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Coffee, Wifi, Waves, MapPin, Calendar, Users, ArrowLeft } from 'lucide-react';

interface Room {
  id: number;
  name: string;
  type: string;
  price: number;
  description: string;
  amenities: string;
  image_url: string;
  gallery_urls?: string;
  rating: number;
}

export default function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = React.useState<Room | null>(null);
  const [activeImage, setActiveImage] = React.useState<string>('');
  const [loading, setLoading] = React.useState(true);
  const [bookingDates, setBookingDates] = React.useState({ checkIn: '', checkOut: '' });
  const [guestInfo, setGuestInfo] = React.useState({ name: '', phone: '' });
  const token = localStorage.getItem('token');

  React.useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.username) {
      setGuestInfo(prev => ({ ...prev, name: user.username }));
    }
  }, []);

  React.useEffect(() => {
    fetch(`/api/rooms/${id}`)
      .then(res => res.json())
      .then(data => {
        setRoom(data);
        setActiveImage(data.image_url);
        setLoading(false);
      });
  }, [id]);

  const handleBook = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    if (!bookingDates.checkIn || !bookingDates.checkOut || !guestInfo.name || !guestInfo.phone) {
      alert('Please complete all fields');
      return;
    }

    const days = (new Date(bookingDates.checkOut).getTime() - new Date(bookingDates.checkIn).getTime()) / (1000 * 3600 * 24);
    if (days <= 0) {
      alert('Check-out must be after check-in');
      return;
    }

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          roomId: room?.id,
          checkIn: bookingDates.checkIn,
          checkOut: bookingDates.checkOut,
          guestName: guestInfo.name,
          guestPhone: guestInfo.phone,
          totalPrice: (room?.price || 0) * days
        })
      });

      if (res.ok) {
        alert('Reservation confirmed! We look forward to welcoming you to Mohammedia.');
        navigate('/profile');
      } else {
        const errorData = await res.json();
        alert(`Booking failed: ${errorData.error || 'Unknown error'}`);
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred while processing your reservation. Please try again.');
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#C5A059]"></div></div>;
  if (!room) return <div className="h-screen flex items-center justify-center">Room not found</div>;

  const amenityIcons: Record<string, any> = {
    'Spa Access': <Star className="h-5 w-5" />,
    'Ocean View': <Waves className="h-5 w-5" />,
    'Gourmet Minibar': <Coffee className="h-5 w-5" />,
    'High-speed Wi-Fi': <Wifi className="h-5 w-5" />,
    'Beachfront': <Waves className="h-5 w-5" />,
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header & Gallery */}
      <div className="relative h-[70vh] flex flex-col md:flex-row gap-2 p-2">
        <div className="relative flex-1 h-full overflow-hidden rounded-2xl group">
          <img 
            src={activeImage || room.image_url} 
            alt={room.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            referrerPolicy="no-referrer" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          
          <button 
            onClick={() => navigate(-1)}
            className="absolute top-6 left-6 bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/40 transition-all z-10"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>

          <div className="absolute bottom-8 left-8 text-white">
            <div className="flex items-center space-x-2 text-[#C5A059] mb-2">
              <MapPin className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Mohammedia, Morocco</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif">{room.name}</h1>
          </div>
        </div>

        {/* Gallery Thumbnails */}
        <div className="flex md:flex-col gap-2 h-32 md:h-full md:w-32 overflow-x-auto md:overflow-y-auto no-scrollbar">
          {[room.image_url, ...(room.gallery_urls ? room.gallery_urls.split(',') : [])].map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImage(img.trim())}
              className={`flex-shrink-0 w-32 h-full md:h-32 rounded-xl overflow-hidden border-2 transition-all ${activeImage === img.trim() ? 'border-[#C5A059] scale-95' : 'border-transparent opacity-70 hover:opacity-100'}`}
            >
              <img src={img.trim()} alt={`Gallery ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </button>
          ))}
          {(!room.gallery_urls || room.gallery_urls.split(',').length < 3) && [1, 2, 3].map((i) => (
            <div key={`placeholder-${i}`} className="flex-shrink-0 w-32 h-full md:h-32 rounded-xl bg-gray-100 flex items-center justify-center text-gray-300">
              <Star className="h-6 w-6 opacity-20" />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Details */}
        <div className="lg:col-cols-2 lg:col-span-2">
          <div className="flex items-center space-x-6 mb-8 py-6 border-b border-gray-100">
            <div className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-[#C5A059]" />
              <span className="font-bold">{room.rating}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-gray-400" />
              <span className="text-gray-600">2 Adults</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="h-5 w-5 text-green-600" />
              <span className="text-gray-600">Verified Luxury</span>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-serif mb-4">Description</h2>
            <p className="text-gray-600 leading-relaxed text-lg">{room.description}</p>
          </div>

          <div>
            <h2 className="text-2xl font-serif mb-6">Premium Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {(room.amenities || '').split(',').filter(a => a.trim()).map((amenity, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="text-[#C5A059]">
                    {amenityIcons[amenity.trim()] || <Star className="h-5 w-5" />}
                  </div>
                  <span className="text-sm font-medium text-gray-700">{amenity.trim()}</span>
                </div>
              ))}
              {(!room.amenities || room.amenities.trim() === '') && (
                <p className="text-gray-400 italic col-span-full">Standard luxury amenities included</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Booking Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-32 bg-white border border-gray-100 shadow-2xl rounded-2xl p-8">
            <div className="flex justify-between items-end mb-8">
              <div>
                <span className="text-4xl font-bold text-[#0A192F]">${room.price}</span>
                <span className="text-gray-400 text-sm ml-2 uppercase tracking-widest">/ Night</span>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Guest Name</label>
                <input 
                  type="text" 
                  placeholder="Full Name"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]"
                  value={guestInfo.name}
                  onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="+212 ..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]"
                  value={guestInfo.phone}
                  onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Check-In</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input 
                      type="date" 
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059] text-sm"
                      value={bookingDates.checkIn}
                      onChange={(e) => setBookingDates({ ...bookingDates, checkIn: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Check-Out</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input 
                      type="date" 
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059] text-sm"
                      value={bookingDates.checkOut}
                      onChange={(e) => setBookingDates({ ...bookingDates, checkOut: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={handleBook}
              className="w-full bg-[#0A192F] text-[#C5A059] py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-[#152A4A] transition-all shadow-lg"
            >
              Reserve Now
            </button>

            <p className="text-center text-xs text-gray-400 mt-4">No payment required today</p>
          </div>
        </div>
      </div>
    </div>
  );
}
