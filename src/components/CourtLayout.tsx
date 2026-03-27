import React, { ReactNode } from 'react';

interface CourtLayoutProps {
  children: ReactNode;
}

export default function CourtLayout({ children }: CourtLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800 font-sans selection:bg-stone-200 selection:text-stone-900 flex flex-col relative overflow-hidden">

      <main className="flex-grow flex flex-col items-center justify-center p-4 relative z-10 w-full">
        <div className="w-full max-w-6xl relative transition-all duration-700 ease-in-out flex flex-col items-center">
          {children}
        </div>
      </main>

      <div className="absolute bottom-4 text-center w-full text-stone-400 text-[10px] uppercase tracking-[0.4em] pointer-events-none">
        哲学法庭 v0.1
      </div>
    </div>
  );
}
