import React from 'react';

export const VahanPlaceholder = () => (
  <div className="w-full h-full border border-[#333] bg-[#0a0a0a] rounded-lg p-3 md:p-6 flex flex-col gap-4 md:gap-6 shadow-2xl relative overflow-hidden">
    <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/4"></div>
    {/* Top Nav */}
    <div className="flex justify-between items-center border-b border-[#333] pb-2 md:pb-4 z-10 relative">
      <div className="flex items-center gap-2 md:gap-3">
        <div className="w-4 h-4 md:w-6 md:h-6 rounded bg-blue-500"></div>
        <div className="font-mono text-[10px] md:text-xs text-white/80">VAHAN_OS</div>
      </div>
      <div className="flex gap-2">
        <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#222]"></div>
      </div>
    </div>
    {/* Body */}
    <div className="flex gap-4 md:gap-6 h-full z-10 relative">
      {/* Sidebar */}
      <div className="w-[30%] flex flex-col gap-2 md:gap-4 border-r border-[#333] pr-2 md:pr-4">
        {[
          {l: 'DASHBOARD', active: true},
          {l: 'VEHICLES', active: false},
          {l: 'DRIVERS', active: false},
          {l: 'ANALYTICS', active: false}
        ].map((i, idx) => (
          <div key={idx} className={`h-6 md:h-8 rounded flex items-center px-2 md:px-3 ${i.active ? 'bg-blue-500/20 text-blue-400' : 'text-[#666]'}`}>
            <span className="font-mono text-[7px] md:text-[9px] tracking-wider">{i.l}</span>
          </div>
        ))}
      </div>
      {/* Content */}
      <div className="flex-1 flex flex-col gap-4 md:gap-6">
        {/* Map area */}
        <div className="w-full h-1/2 bg-[#111] rounded-md border border-[#333] relative overflow-hidden flex flex-col p-4">
          <div className="font-mono text-[8px] md:text-[10px] text-[#888] mb-2">LIVE TRACKING</div>
          <svg className="w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 50 Q 25 25, 50 50 T 100 50" stroke="#3b82f6" strokeWidth="0.5" fill="none" strokeDasharray="2 2"/>
            <path d="M0 70 Q 25 45, 50 70 T 100 70" stroke="#3b82f6" strokeWidth="0.5" fill="none"/>
          </svg>
          <div className="absolute top-1/2 left-1/2 w-2 h-2 md:w-3 md:h-3 bg-blue-500 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
          <div className="absolute top-1/2 left-[30%] w-1.5 h-1.5 md:w-2 md:h-2 bg-red-500 rounded-full"></div>
          <div className="absolute top-[30%] left-[70%] w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full"></div>
        </div>
        {/* Data Cards */}
        <div className="grid grid-cols-2 gap-2 md:gap-4 flex-1">
          {[
            { l: 'ACTIVE FLEET', v: '1,204', c: 'text-white' },
            { l: 'ALERTS', v: '12', c: 'text-red-400' }
          ].map((stat, i) => (
            <div key={i} className="bg-[#111] rounded-md border border-[#333] p-3 md:p-5 flex flex-col justify-between">
              <div className="font-mono text-[8px] md:text-[10px] text-[#666]">{stat.l}</div>
              <div className={`font-display text-2xl md:text-4xl ${stat.c}`}>{stat.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const TypographyPlaceholder = () => (
  <div className="w-full h-full bg-[#f4f4f0] rounded-lg p-6 md:p-12 flex flex-col justify-between overflow-hidden shadow-inner relative border border-[#ddd]">
    <div className="flex justify-between items-start w-full border-b border-black pb-4">
      <div className="text-black font-serif text-lg md:text-xl italic">Chapter 01</div>
      <div className="text-black font-mono text-xs uppercase tracking-widest">The Grid</div>
    </div>
    
    <div className="w-full flex-1 flex flex-col justify-center items-center py-10">
      <div className="text-[120px] md:text-[200px] text-black font-serif leading-none tracking-tighter mix-blend-multiply">
        Aa
      </div>
    </div>
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full border-t border-black pt-4">
      {[1,2,3,4].map(i => (
        <div key={i} className="flex flex-col gap-1">
          <div className="font-mono text-[8px] uppercase tracking-widest text-black/50">Weight</div>
          <div className="font-serif text-xs md:text-sm text-black">Regular</div>
        </div>
      ))}
    </div>
  </div>
);

export const MisstakePlaceholder = () => (
  <div className="w-full h-full bg-[#050505] rounded-lg border border-[#333] relative overflow-hidden flex items-center justify-center">
    {/* Grid bg */}
    <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
    
    {/* Game UI */}
    <div className="w-[80%] aspect-video bg-[#111] border-2 border-brand-accent/50 rounded flex flex-col relative z-10 shadow-[0_0_30px_rgba(200,62,62,0.15)]">
      {/* Header */}
      <div className="h-6 md:h-8 border-b border-brand-accent/30 flex items-center justify-between px-4 bg-brand-accent/5">
        <div className="font-mono text-[8px] md:text-[10px] text-brand-accent uppercase tracking-widest animate-pulse">LIVES: 3</div>
        <div className="font-mono text-[8px] md:text-[10px] text-white uppercase tracking-widest">SCORE: 0450</div>
      </div>
      
      {/* Game area */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        {/* Player */}
        <div className="w-6 h-6 md:w-10 md:h-10 border-2 border-white rotate-45 flex items-center justify-center">
          <div className="w-2 h-2 md:w-3 md:h-3 bg-white"></div>
        </div>
        
        {/* Enemies */}
        <div className="absolute top-[20%] left-[20%] w-4 h-4 md:w-6 md:h-6 border border-brand-accent rounded-full flex items-center justify-center">
          <div className="w-1 h-1 bg-brand-accent rounded-full"></div>
        </div>
        <div className="absolute bottom-[30%] right-[25%] w-4 h-4 md:w-6 md:h-6 border border-brand-accent rounded-full flex items-center justify-center">
          <div className="w-1 h-1 bg-brand-accent rounded-full"></div>
        </div>
      </div>
    </div>
  </div>
);

export const MontyPlaceholder = () => (
  <div className="w-full h-full bg-[#161616] rounded-lg border border-[#333] flex flex-col items-center justify-center relative overflow-hidden p-6 md:p-10 shadow-2xl">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]"></div>
    <div className="font-display text-white text-3xl md:text-5xl uppercase tracking-widest mb-10 md:mb-16">CHOOSE</div>
    
    <div className="flex gap-4 md:gap-8 items-end justify-center w-full h-32 md:h-48 z-10">
      {[1,2,3].map((door, i) => (
        <div key={i} className={`relative w-[25%] h-full bg-gradient-to-b from-[#2a2a2a] to-[#111] border border-[#444] rounded-t flex flex-col items-center justify-center shadow-lg transition-transform duration-300 hover:-translate-y-2`}>
          <div className="text-[#888] font-display text-4xl md:text-6xl">{door}</div>
          <div className="absolute right-2 md:right-3 top-1/2 w-1 md:w-2 h-8 md:h-12 bg-[#111] rounded-l-sm border border-[#333] border-r-0"></div>
        </div>
      ))}
    </div>
    
    <div className="mt-12 md:mt-16 bg-[#222] border border-[#333] rounded px-6 py-3 flex items-center gap-4">
      <div className="font-mono text-[9px] md:text-[11px] text-[#888] uppercase tracking-widest">Win Probability</div>
      <div className="font-mono text-[10px] md:text-[12px] text-green-400 font-bold">66.6%</div>
    </div>
  </div>
);
