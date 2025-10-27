'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Loader } from 'lucide-react';
import useAuthStore from '@/store/authStore';
import Link from 'next/link';
import Input from '../ui/Input';
import Button from '../ui/Button';
import api from '@/lib/api';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const tokens = await api('/authentifications/login/', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      login(tokens);
      router.push('/profile');
    } catch (err) {
      setError(err.message || 'Ошибка входа');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input id="email" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} icon={Mail} />
        <Input id="password" type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} icon={Lock} />
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <div className="pt-2">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? <Loader className="animate-spin" /> : 'Войти'}
          </Button>
        </div>
      </form>
      <p className="text-center text-sm text-slate-500">
        Впервые здесь?{' '}
        <Link href="/register" className="font-semibold text-amber-500 hover:underline">
          Создать аккаунт.
        </Link>
      </p>
    </div>
  );
}