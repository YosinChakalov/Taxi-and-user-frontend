'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, User, Lock, Loader } from 'lucide-react';
import useAuthStore from '@/store/authStore';
import Link from 'next/link';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function RegisterForm() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const register = useAuthStore((state) => state.register);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await register({ username, email, password });
      router.push('/auth-pending');
    } catch (err) {
      setError(err.message || 'Ошибка регистрации');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input id="username" type="text" placeholder="Имя пользователя" value={username} onChange={(e) => setUsername(e.target.value)} icon={User} />
        <Input id="email" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} icon={Mail} />
        <Input id="password" type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} icon={Lock} />
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <div className="pt-2">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? <Loader className="animate-spin" /> : 'Зарегистрироваться'}
          </Button>
        </div>
      </form>
      <p className="text-center text-sm text-slate-500">
        Уже есть аккаунт?{' '}
        <Link href="/login" className="font-semibold text-amber-500 hover:underline">
          Войти.
        </Link>
      </p>
    </div>
  );
}