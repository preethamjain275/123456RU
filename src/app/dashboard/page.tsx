
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardRedirect() {
  const router = useRouter();

  useEffect(() => {
    // Default entry point for dashboard redirects to the citizen view
    router.replace('/dashboard/citizen');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="flex gap-2 items-center animate-pulse">
        <div className="w-3 h-3 bg-primary rounded-full" />
        <div className="w-3 h-3 bg-destructive rounded-full" />
        <div className="w-3 h-3 bg-google-yellow rounded-full" />
        <div className="w-3 h-3 bg-accent rounded-full" />
        <span className="ml-2 font-black text-slate-400 text-sm uppercase tracking-widest">Loading Dashboard...</span>
      </div>
    </div>
  );
}
