'use client';

export default function Input({ id, type, placeholder, value, onChange, icon: Icon }) {
  return (
    <div className="relative w-full">
      {Icon && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"><Icon size={20} /></span>}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        autoComplete={id}
        className="w-full h-12 bg-slate-100/80 text-slate-900 placeholder-slate-400 border-2 border-slate-200 rounded-lg focus:bg-white focus:border-amber-400 transition-colors duration-200 outline-none pl-11 pr-4"
      />
    </div>
  );
}