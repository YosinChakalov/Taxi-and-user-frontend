'use client';

import { motion } from 'framer-motion';
import useTripStore from '@/store/tripStore';
import TripCard from './TripCard';
import { Car } from 'lucide-react';

export default function TripList({ onEdit, onBook, onViewDetails }) {
  const trips = useTripStore((state) => state.trips);
  if (!trips || trips.length === 0) return <div className="text-center text-slate-500 mt-20"><Car size={64} className="mx-auto"/><h2 className="text-2xl font-bold">Поездок нет</h2></div>;
  return (
    <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.07 } } }}>
      {trips.map((trip) => <TripCard key={trip.id} trip={trip} onEdit={onEdit} onBook={onBook} onViewDetails={onViewDetails} />)}
    </motion.div>
  );
}