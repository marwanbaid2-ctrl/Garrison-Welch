import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  BedDouble, 
  CalendarCheck, 
  Users, 
  Plus, 
  Trash2, 
  Edit3, 
  TrendingUp, 
  DollarSign,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';

interface Stats {
  total_revenue: number;
  total_bookings: number;
  total_rooms: number;
  total_users: number;
}

interface Booking {
  id: number;
  room_name: string;
  user_name: string;
  user_email: string;
  check_in: string;
  check_out: string;
  total_price: number;
  status: string;
  guest_name: string;
  guest_phone: string;
  created_at: string;
}

interface Room {
  id: number;
  name: string;
  type: string;
  price: number;
  description: string;
  amenities: string;
  image_url: string;
  gallery_urls?: string;
  is_available: number;
}

interface User {
  id: number;
  username: string;
  email: string;
  role: string;
  created_at: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = React.useState<'stats' | 'rooms' | 'bookings' | 'users'>('stats');
  const [stats, setStats] = React.useState<Stats | null>(null);
  const [bookings, setBookings] = React.useState<Booking[]>([]);
  const [rooms, setRooms] = React.useState<Room[]>([]);
  const [users, setUsers] = React.useState<User[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isRoomModalOpen, setIsRoomModalOpen] = React.useState(false);
  const [editingRoom, setEditingRoom] = React.useState<Room | null>(null);

  const token = localStorage.getItem('token');

  const fetchData = React.useCallback(async () => {
    setLoading(true);
    try {
      const headers = { 'Authorization': `Bearer ${token}` };
      
      const [statsRes, bookingsRes, roomsRes, usersRes] = await Promise.all([
        fetch('/api/admin/stats', { headers }),
        fetch('/api/admin/bookings', { headers }),
        fetch('/api/rooms'), // Public rooms API is fine
        fetch('/api/admin/users', { headers })
      ]);

      setStats(await statsRes.json());
      setBookings(await bookingsRes.json());
      setRooms(await roomsRes.json());
      setUsers(await usersRes.json());
    } catch (err) {
      console.error('Failed to fetch admin data', err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  React.useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleUpdateBookingStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`/api/admin/bookings/${id}/status`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteRoom = async (id: number) => {
    if (!confirm('Are you sure you want to delete this room?')) return;
    try {
      const res = await fetch(`/api/admin/rooms/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRoomSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const roomData = {
      name: formData.get('name'),
      type: formData.get('type'),
      price: Number(formData.get('price')),
      description: formData.get('description'),
      amenities: formData.get('amenities'),
      image_url: formData.get('image_url'),
      gallery_urls: formData.get('gallery_urls'),
      is_available: formData.get('is_available') === 'on' ? 1 : 0
    };

    try {
      const url = editingRoom ? `/api/admin/rooms/${editingRoom.id}` : '/api/admin/rooms';
      const method = editingRoom ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(roomData)
      });
      if (res.ok) {
        setIsRoomModalOpen(false);
        setEditingRoom(null);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateUserRole = async (id: number, role: string) => {
    try {
      const res = await fetch(`/api/admin/users/${id}/role`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ role })
      });
      if (res.ok) fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading && !stats) return <div className="h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#C5A059]"></div></div>;

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-serif text-[#0A192F]">Admin Dashboard</h1>
            <p className="text-gray-500 mt-1 uppercase tracking-widest text-xs font-bold">Management & Analytics</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-2">
            <button 
              onClick={() => { setEditingRoom(null); setIsRoomModalOpen(true); }}
              className="bg-[#C5A059] text-[#0A192F] px-6 py-2 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-[#D4B475] transition-all flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Add New Room</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm mb-8 border border-gray-100">
          {[
            { id: 'stats', label: 'Overview', icon: LayoutDashboard },
            { id: 'rooms', label: 'Rooms', icon: BedDouble },
            { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
            { id: 'users', label: 'Users', icon: Users },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-md transition-all uppercase text-xs font-bold tracking-widest ${
                activeTab === tab.id 
                ? 'bg-[#0A192F] text-[#C5A059] shadow-md' 
                : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'stats' && stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Revenue" value={`$${stats.total_revenue.toLocaleString()}`} icon={DollarSign} color="text-green-600" />
              <StatCard title="Total Bookings" value={stats.total_bookings} icon={CalendarCheck} color="text-blue-600" />
              <StatCard title="Total Rooms" value={stats.total_rooms} icon={BedDouble} color="text-[#C5A059]" />
              <StatCard title="Total Users" value={stats.total_users} icon={Users} color="text-purple-600" />
            </div>
          )}

          {activeTab === 'rooms' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Room</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Type</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Price</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Status</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {rooms.map((room) => (
                    <tr key={room.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img src={room.image_url} alt="" className="h-10 w-10 rounded-lg object-cover" />
                          <span className="font-medium text-[#0A192F]">{room.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{room.type}</td>
                      <td className="px-6 py-4 font-bold text-[#0A192F]">${room.price}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                          room.is_available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {room.is_available ? 'Available' : 'Maintenance'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button onClick={() => { setEditingRoom(room); setIsRoomModalOpen(true); }} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button onClick={() => handleDeleteRoom(room.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Guest</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Room</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Dates</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Total</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Status</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-[#0A192F]">{booking.guest_name}</span>
                          <span className="text-xs text-gray-400">{booking.guest_phone}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{booking.room_name}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <div className="flex flex-col">
                          <span>{new Date(booking.check_in).toLocaleDateString()}</span>
                          <span className="text-[10px] text-gray-400 uppercase">to {new Date(booking.check_out).toLocaleDateString()}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-[#0A192F]">${booking.total_price}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center w-fit space-x-1 ${
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 
                          booking.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {booking.status === 'confirmed' ? <CheckCircle className="h-3 w-3" /> : 
                           booking.status === 'cancelled' ? <XCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                          <span>{booking.status}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        {booking.status === 'pending' && (
                          <button onClick={() => handleUpdateBookingStatus(booking.id, 'confirmed')} className="text-xs font-bold text-green-600 hover:underline">Confirm</button>
                        )}
                        {booking.status !== 'cancelled' && (
                          <button onClick={() => handleUpdateBookingStatus(booking.id, 'cancelled')} className="text-xs font-bold text-red-600 hover:underline">Cancel</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">User</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Email</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Joined</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Role</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-[#0A192F]">{user.username}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{new Date(user.created_at).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                          user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <select 
                          value={user.role}
                          onChange={(e) => handleUpdateUserRole(user.id, e.target.value)}
                          className="text-xs border border-gray-200 rounded p-1 outline-none focus:ring-1 focus:ring-[#C5A059]"
                        >
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>

      {/* Room Modal */}
      {isRoomModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
          >
            <div className="bg-[#0A192F] p-6 text-white flex justify-between items-center">
              <h2 className="text-xl font-serif">{editingRoom ? 'Edit Room' : 'Add New Room'}</h2>
              <button onClick={() => setIsRoomModalOpen(false)}><XCircle className="h-6 w-6" /></button>
            </div>
            <form onSubmit={handleRoomSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Room Name</label>
                <input name="name" defaultValue={editingRoom?.name} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Type</label>
                <input name="type" defaultValue={editingRoom?.type} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Price per Night</label>
                <input name="price" type="number" defaultValue={editingRoom?.price} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Main Image URL</label>
                <input name="image_url" defaultValue={editingRoom?.image_url} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Gallery Image URLs (comma separated)</label>
                <input name="gallery_urls" defaultValue={editingRoom?.gallery_urls} placeholder="https://image1.jpg, https://image2.jpg" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Amenities (comma separated)</label>
                <input name="amenities" defaultValue={editingRoom?.amenities} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Description</label>
                <textarea name="description" defaultValue={editingRoom?.description} required rows={3} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-[#C5A059]"></textarea>
              </div>
              <div className="md:col-span-2 flex items-center space-x-3">
                <input type="checkbox" name="is_available" defaultChecked={editingRoom ? editingRoom.is_available === 1 : true} className="h-5 w-5 rounded border-gray-300 text-[#C5A059] focus:ring-[#C5A059]" />
                <label className="text-sm font-medium text-gray-700">Available for Booking</label>
              </div>
              <div className="md:col-span-2 pt-4">
                <button type="submit" className="w-full bg-[#0A192F] text-[#C5A059] py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-[#152A4A] transition-all">
                  {editingRoom ? 'Update Room' : 'Create Room'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: { title: string, value: string | number, icon: any, color: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
      <div className={`p-3 rounded-lg bg-gray-50 ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-[#0A192F]">{value}</p>
      </div>
    </div>
  );
}
