'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Loader } from 'lucide-react';
import PrivateRoute from '@/components/shared/PrivateRoute';
import useProfileStore from '@/store/profileStore';
import ProfileDetail from '@/components/profile/ProfileDetail';
import ProfileEditModal from '@/components/profile/ProfileEditModal';
import RelatedItemsList from '@/components/profile/RelatedItemsList';

export default function ProfilePage() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { profile, isLoading, error, fetchProfile } = useProfileStore();

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const renderContent = () => {
    if (isLoading) return <div className="flex justify-center mt-20"><Loader className="animate-spin" size={48} /></div>;
    if (error) return <div className="text-center text-red-500 flex flex-col items-center gap-4 mt-20"><AlertTriangle size={48} /><p>Ошибка: {error}</p></div>;
    if (!profile) return <p className="text-center text-slate-500 mt-20">Профиль не найден.</p>;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <ProfileDetail profile={profile} onEdit={() => setIsEditModalOpen(true)} />
        </div>
        <div className="lg:col-span-2 space-y-8">
          <RelatedItemsList title="Мои бронирования" items={profile.Bookings} type="booking" />
          <RelatedItemsList title="Мои поездки (Водитель)" items={profile.Trips} type="trip" />
        </div>
      </div>
    );
  };

  return (
    <PrivateRoute>
      <div className="h-full">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {renderContent()}
        </motion.div>
        <ProfileEditModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} />
      </div>
    </PrivateRoute>
  );
}