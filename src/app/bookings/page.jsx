'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Briefcase, Loader } from 'lucide-react';
import PrivateRoute from '@/components/shared/PrivateRoute';
import useBookingStore from '@/store/bookingStore';
import BookingList from '@/components/bookings/BookingList';

export default function BookingsPage() {
  const { bookings, isLoading, error, fetchBookings } = useBookingStore();

  useEffect(() => { fetchBookings() }, [fetchBookings]);

  const renderContent = () => {
    if (isLoading) return <div className="flex justify-center mt-20"><Loader className="animate-spin" size={48} /></div>;
    if (error) return <div className="text-center text-red-500 mt-20"><AlertTriangle size={48} /><p>Ошибка: {error}</p></div>;
    return <BookingList bookings={bookings} />;
  }

  return (
    <PrivateRoute>
      <div className="h-full">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 flex items-center gap-3 mb-10"><Briefcase/>Мои бронирования</h1>
          {renderContent()}
        </motion.div>
      </div>
    </PrivateRoute>
  );
}