import LoginForm from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="h-full flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900">Добро пожаловать!</h1>
          <p className="text-slate-500 mt-2">Войдите, чтобы продолжить.</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}