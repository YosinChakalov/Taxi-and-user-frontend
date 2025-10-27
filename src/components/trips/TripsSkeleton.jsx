'use client';

const SkeletonCard = () => (
  <div className="bg-white border border-slate-200 rounded-2xl shadow-lg">
    <div className="p-6 animate-pulse">
      <div className="h-6 w-3/4 bg-slate-200 rounded mb-3"></div>
      <div className="h-4 w-1/2 bg-slate-200 rounded mb-6"></div>
      <div className="h-4 w-full bg-slate-200 rounded"></div>
      <div className="h-4 w-5/6 bg-slate-200 rounded mt-1"></div>
    </div>
    <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-between items-center">
      <div className="h-5 w-1/4 bg-slate-200 rounded"></div>
      <div className="h-5 w-1/4 bg-slate-200 rounded"></div>
      <div className="h-5 w-1/4 bg-slate-200 rounded"></div>
    </div>
  </div>
);

export default function TripsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <SkeletonCard /><SkeletonCard /><SkeletonCard />
      <SkeletonCard /><SkeletonCard /><SkeletonCard />
    </div>
  );
}