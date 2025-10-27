'use client';

import { motion } from 'framer-motion';
import { MapPin, Users, Trash2 } from 'lucide-react';
import useBookingStore from '@/store/bookingStore';

export default function BookingItem({ booking }) {
  const { deleteBooking } = useBookingStore();

  const handleCancel = () => {
    if (confirm('Отменить это бронирование?')) {
      deleteBooking(booking.id);
    }
  }

  const variants = { hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } };

  return (
    <motion.li variants={variants} className="py-4 flex justify-between items-center group">
      <div>
        <h3 className="text-lg font-bold text-slate-800">{booking.trip.title}</h3>
        <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
          <span className="flex items-center gap-1.5"><MapPin size={14}/>{booking.trip.from_where} → {booking.trip.to_where}</span>
          <span className="flex items-center gap-1.5"><Users size={14}/>{booking.book_seats} мест</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${booking.is_active === 'active' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-600'}`}>
          {booking.is_active === 'active' ? 'Активно' : 'Неактивно'}
        </span>
        <button onClick={handleCancel} className="p-2 text-slate-500 hover:text-red-500 rounded-full hover:bg-red-100 transition-colors opacity-0 group-hover:opacity-100">
          <Trash2 size={16}/>
        </button>
      </div>
    </motion.li>
  );
}