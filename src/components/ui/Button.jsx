'use client';

export default function Button({ type = 'submit', disabled, children, onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="w-full h-12 px-6 font-semibold text-white bg-amber-500 rounded-lg shadow-md hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 transition-all duration-200 disabled:bg-amber-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {children}
    </button>
  );
}