import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, CreditCard, CheckCircle, Clock, LogOut } from 'lucide-react';

interface Booking {
  id: number;
  room_id: number;
  room_name: string;
  image_url: string;
  check_in: string;
  check_out: string;
  guest_name: string;
  guest_phone: string;
  total_price: number;
  status: string;
  created_at: string;
  price_per_night?: number;
}

export default function Profile() {
  const navigate = useNavigate();
  const [bookings, setBookings] = React.useState<Booking[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [editingBooking, setEditingBooking] = React.useState<Booking | null>(null);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const fetchBookings = React.useCallback(() => {
    if (!token) return;
    setLoading(true);
    fetch('/api/my-bookings', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setBookings(data);
        setLoading(false);
      });
  }, [token]);

  React.useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) return;

    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setBookings(bookings.filter(b => b.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBooking) return;

    const days = (new Date(editingBooking.check_out).getTime() - new Date(editingBooking.check_in).getTime()) / (1000 * 3600 * 24);
    if (days <= 0) {
      alert('Check-out must be after check-in');
      return;
    }

    const pricePerNight = editingBooking.price_per_night || (editingBooking.total_price / 1); // Fallback
    const newTotalPrice = pricePerNight * days;

    try {
      const res = await fetch(`/api/bookings/${editingBooking.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          checkIn: editingBooking.check_in,
          checkOut: editingBooking.check_out,
          guestName: editingBooking.guest_name,
          guestPhone: editingBooking.guest_phone,
          totalPrice: newTotalPrice
        })
      });

      if (res.ok) {
        setEditingBooking(null);
        fetchBookings();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!token) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-xl font-serif text-gray-500">Please login to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] py-12">
      <div className="max-w-5xl mx-auto px-4">
        {/* Profile Header */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-12 flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0"
        >
          <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
            <div className="w-24 h-24 bg-[#0A192F] rounded-full flex items-center justify-center text-[#C5A059] text-4xl font-serif">
              {user.username?.[0]?.toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-serif text-[#0A192F] mb-1">Welcome, {user.username}</h1>
              <p className="text-gray-500 flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>BAID HOTEL Member</span>
              </p>
              <p className="text-sm text-gray-400 mt-2">{user.email}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-2 bg-red-50 text-red-600 px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-red-100 transition-all border border-red-100"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </motion.div>

        {/* Bookings Section */}
        <div>
          <h2 className="text-2xl font-serif text-[#0A192F] mb-8 flex items-center space-x-3">
            <Calendar className="h-6 w-6 text-[#C5A059]" />
            <span>Your Reservations</span>
          </h2>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#C5A059]"></div>
            </div>
          ) : bookings.length === 0 ? (
            <div className="bg-white p-12 rounded-xl text-center border border-dashed border-gray-300">
              <p className="text-gray-500 mb-4">You haven't made any reservations yet.</p>
              <button className="text-[#C5A059] font-bold uppercase tracking-widest text-sm hover:underline">Explore Rooms</button>
            </div>
          ) : (
            <div className="space-y-6">
              {bookings.map((booking) => (
                <motion.div 
                  key={booking.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row"
                >
                  <div className="md:w-48 h-48 md:h-auto">
                    <img 
                      src={booking.image_url} 
                      alt={booking.room_name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-serif text-[#0A192F] mb-2">{booking.room_name}</h3>
                        <div className="flex flex-col space-y-1 text-sm text-gray-500">
                          <div className="flex items-center space-x-1"><Clock className="h-4 w-4" /> <span>{booking.check_in} — {booking.check_out}</span></div>
                          <div className="flex items-center space-x-1 font-medium text-[#0A192F]"><span>Guest: {booking.guest_name}</span></div>
                          <div className="flex items-center space-x-1"><span>Phone: {booking.guest_phone}</span></div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full uppercase tracking-widest flex items-center space-x-1">
                          <CheckCircle className="h-3 w-3" />
                          <span>{booking.status}</span>
                        </span>
                        <span className="text-lg font-bold text-[#0A192F] mt-2">${booking.total_price}</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-50 flex justify-between items-center">
                      <div className="text-xs text-gray-400">
                        Booked on {new Date(booking.created_at).toLocaleDateString()}
                      </div>
                      <div className="flex space-x-4">
                        <button 
                          onClick={() => setEditingBooking(booking)}
                          className="text-[#0A192F] text-xs font-bold uppercase tracking-widest hover:text-[#C5A059] transition-colors"
                        >
                          Modify
                        </button>
                        <button 
                          onClick={() => handleDelete(booking.id)}
                          className="text-red-600 text-xs font-bold uppercase tracking-widest hover:text-red-800 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editingBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
          >
            <h3 className="text-2xl font-serif text-[#0A192F] mb-6">Modify Reservation</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Guest Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]"
                  value={editingBooking.guest_name}
                  onChange={(e) => setEditingBooking({ ...editingBooking, guest_name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]"
                  value={editingBooking.guest_phone}
                  onChange={(e) => setEditingBooking({ ...editingBooking, guest_phone: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Check-In</label>
                  <input 
                    type="date" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059] text-sm"
                    value={editingBooking.check_in}
                    onChange={(e) => setEditingBooking({ ...editingBooking, check_in: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Check-Out</label>
                  <input 
                    type="date" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059] text-sm"
                    value={editingBooking.check_out}
                    onChange={(e) => setEditingBooking({ ...editingBooking, check_out: e.target.value })}
                  />
                </div>
              </div>
              <div className="pt-6 flex space-x-4">
                <button 
                  type="button"
                  onClick={() => setEditingBooking(null)}
                  className="flex-1 py-3 border border-gray-200 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-[#0A192F] text-[#C5A059] rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-[#152A4A] transition-all"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
