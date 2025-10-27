'use client';

import { User, Mail, Edit } from 'lucide-react';

export default function ProfileDetail({ profile, onEdit }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg h-full">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center">
            <User size={32} className="text-slate-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{profile.name}</h1>
            <p className="text-sm text-slate-500 flex items-center gap-2 mt-1"><Mail size={14} />{profile.email}</p>
          </div>
        </div>
        <button onClick={onEdit} className="p-2 text-slate-500 hover:text-amber-500 rounded-full hover:bg-amber-100 transition-colors">
          <Edit size={18} />
        </button>
      </div>
      <div className="mt-6 border-t border-slate-200 pt-4">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Bio</h2>
        <p className="text-slate-600 mt-2">{profile.bio || 'Информация отсутствует.'}</p>
      </div>
    </div>
  );
}