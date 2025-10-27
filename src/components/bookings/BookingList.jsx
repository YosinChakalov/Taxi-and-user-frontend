'use client';

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import BookingItem from './BookingItem';

export default function BookingList({ bookings }) {
  if (!bookings || bookings.length === 0) {
    return (
      <div className="text-center text-slate-500 mt-20 flex flex-col items-center gap-4">
        <Briefcase size={64} />
        <h2 className="text-2xl font-bold">У вас пока нет бронирований</h2>
        <p>Найдите подходящую поездку и забронируйте место.</p>
      </div>
    );
  }

  return (
    <motion.div className="bg-white p-8 rounded-2xl shadow-lg" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
      <ul className="divide-y divide-slate-200">
        {bookings.map((booking) => <BookingItem key={booking.id} booking={booking} />)}
      </ul>
    </motion.div>
  );
}