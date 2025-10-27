'use client';

import Link from 'next/link';
import useAuthStore from '@/store/authStore';
import Button from '../ui/Button';
import { LogOut, User, Briefcase } from 'lucide-react';

export default function Header() {
  const { isAuthenticated, user, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-slate-900">TaxiApp</span>
          </Link>
          
          <div className="flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link href="/trip" className="font-semibold text-slate-600 hover:text-slate-900">Поездки</Link>
                <Link href="/bookings" className="font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-2"><Briefcase size={18}/>Мои бронирования</Link>
                <Link href="/profile" className="flex items-center gap-2 font-semibold text-slate-600 hover:text-slate-900"><User size={18} />{user?.username}</Link>
                <button onClick={logout} className="font-semibold text-slate-600 hover:text-amber-600 flex items-center gap-2"><LogOut size={18}/>Выйти</button>
              </>
            ) : (
              <>
                <Link href="/login" className="font-semibold text-slate-600 hover:text-slate-900">Войти</Link>
                <div className="w-36"><Link href="/register"><Button type="button">Регистрация</Button></Link></div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}