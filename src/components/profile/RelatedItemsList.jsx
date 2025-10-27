'use client';

import { Book, Car } from 'lucide-react';

export default function RelatedItemsList({ title, items, type }) {
  const icon = type === 'booking' ? <Book className="text-amber-500" /> : <Car className="text-amber-500" />;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
      <h2 className="text-xl font-bold text-slate-900 mb-4">{title}</h2>
      {items.length > 0 ? (
        <ul className="space-y-4">
          {items.map(item => (
            <li key={item.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
              {icon}
              <div>
                <p className="font-semibold text-slate-700">{item.name || `Поездка до ${item.destination}`}</p>
                <p className="text-sm text-slate-500">Статус: {item.status}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-slate-500">Здесь пока ничего нет.</p>
      )}
    </div>
  );
}