'use client';

import { motion } from 'framer-motion';
import { Edit, Trash2, MapPin, Users, DollarSign, Calendar, Briefcase } from 'lucide-react';
import useTripStore from '@/store/tripStore';
import useAuthStore from '@/store/authStore';
import Button from '../ui/Button';

export default function TripCard({ trip, onEdit, onBook, onViewDetails }) {
  const { deleteTrip } = useTripStore();
  const { user } = useAuthStore();
  
  const isDriver = user?.id === trip.driver_id;
  const canBook = !isDriver && user?.role === 'user' && trip.seats > 0;

  const handleDelete = (e) => { e.stopPropagation(); if (confirm(`Удалить "${trip.title}"?`)) { deleteTrip(trip.id) } };
  const handleEdit = (e) => { e.stopPropagation(); onEdit(trip) };
  const handleBook = (e) => { e.stopPropagation(); onBook(trip) };
  
  const cardVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

  return (
    <motion.div variants={cardVariants} onClick={() => onViewDetails(trip)} className="bg-white border border-slate-200 rounded-2xl shadow-lg flex flex-col justify-between group cursor-pointer">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-slate-900 pr-4">{trip.title}</h3>
          {isDriver && (
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={handleEdit} className="p-2 text-slate-500 hover:text-amber-500"><Edit size={16} /></button>
              <button onClick={handleDelete} className="p-2 text-slate-500 hover:text-red-500"><Trash2 size={16} /></button>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 text-slate-500 mt-2"><MapPin size={14}/><span>{trip.from_where} → {trip.to_where}</span></div>
        <p className="text-sm text-slate-600 mt-4 h-10 overflow-hidden">{trip.desc}</p>
      </div>
      <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 space-y-4">
        <div className="flex justify-between items-center text-sm font-semibold">
          <div className="flex items-center gap-2 text-slate-600"><Users size={16}/><span>{trip.seats} мест</span></div>
          <div className="flex items-center gap-2 text-green-600"><DollarSign size={16}/><span>{trip.price} $</span></div>
          <div className="flex items-center gap-2 text-slate-600"><Calendar size={16}/><span>{new Date(trip.date).toLocaleDateString()}</span></div>
        </div>
        {canBook && <Button onClick={handleBook} type="button"><Briefcase size={18}/>Забронировать</Button>}
      </div>
    </motion.div>
  );
}