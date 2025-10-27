import RegisterForm from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="h-full flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900">Создать аккаунт</h1>
          <p className="text-slate-500 mt-2">Начните свое путешествие с нами.</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}