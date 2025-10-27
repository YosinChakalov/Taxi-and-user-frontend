'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader, X, User, FileText } from 'lucide-react';
import useProfileStore from '@/store/profileStore';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function ProfileEditModal({ isOpen, onClose }) {
  const { profile, updateProfile } = useProfileStore();
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    if (isOpen && profile) {
      setName(profile.name);
      setBio(profile.bio || '');
    }
  }, [isOpen, profile]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setIsLoading(true);
    try {
      await updateProfile(profile.id, { name, bio });
      onClose();
    } catch (err) {
      setError(err.message || "Не удалось обновить профиль");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="w-full max-w-lg bg-white rounded-2xl p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-800"><X /></button>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Редактировать профиль</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input id="name" type="text" placeholder="Имя" value={name} onChange={(e) => setName(e.target.value)} icon={User} />
              <div className="relative w-full">
                  <FileText size={20} className="absolute left-3.5 top-5 text-slate-400" />
                  <textarea
                    id="bio"
                    placeholder="Bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full h-32 bg-slate-100/80 text-slate-900 placeholder-slate-400 border-2 border-slate-200 rounded-lg focus:bg-white focus:border-amber-400 transition-colors duration-200 outline-none pl-11 pr-4 pt-4 resize-none"
                  />
              </div>
              {error && <p className="text-red-500 text-sm animate-pulse text-center">{error}</p>}
              <div className="pt-4">
                <Button type="submit" disabled={isLoading}>{isLoading ? <Loader className="animate-spin" /> : 'Сохранить'}</Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}