import React, { useState } from 'react';
import { Search as SearchIcon, Camera, Zap, BadgeCheck, MapPin } from 'lucide-react';
import { PROS, OFICIOS } from '../data.js';
import { ScreenHeader, Chip } from '../ui.jsx';

export default function Search({ onOpenPro }) {
  const [q, setQ] = useState('');
  const [minTrust, setMinTrust] = useState(0);
  const [oficio, setOficio] = useState(null);

  const results = Object.values(PROS).filter(p =>
    p.trustScore >= minTrust &&
    (!oficio || p.oficio === oficio) &&
    (q === '' || [p.specialty, p.name, p.city].some(s => s.toLowerCase().includes(q.toLowerCase())))
  ).sort((a, b) => b.trustScore - a.trustScore);

  return (
    <div className="anim-fade pb-24">
      <ScreenHeader>
        <h1 className="mb-3 text-xl font-black text-white">Buscar profesionales</h1>
        <div className="flex gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-ink-700 bg-ink-850 px-3 transition focus-within:border-mint-500">
            <SearchIcon size={16} className="shrink-0 text-fog-500" />
            <input value={q} onChange={e => setQ(e.target.value)}
              placeholder="Pintura, remodelación, Bogotá…"
              className="w-full bg-transparent py-3 text-sm text-white placeholder-fog-500 outline-none" />
          </div>
          <button className="rounded-xl border border-ink-700 bg-ink-850 px-3.5 text-fog-400 transition hover:border-mint-500 hover:text-mint-400"
            title="Búsqueda visual con IA">
            <Camera size={18} />
          </button>
        </div>
        <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5">
          <Chip selected={!oficio} onClick={() => setOficio(null)} className="shrink-0 !py-1.5 text-xs">Todos</Chip>
          {OFICIOS.map(o => (
            <Chip key={o.id} selected={oficio === o.id} onClick={() => setOficio(oficio === o.id ? null : o.id)}
              className="shrink-0 !py-1.5 text-xs">
              {o.emoji} {o.label}
            </Chip>
          ))}
        </div>
        <div className="mt-3">
          <div className="mb-1 flex justify-between text-xs text-fog-400">
            <span>Trust Score mínimo</span>
            <span className="font-bold text-mint-400">{minTrust}+</span>
          </div>
          <input type="range" min="0" max="95" step="5" value={minTrust}
            onChange={e => setMinTrust(+e.target.value)} className="w-full accent-emerald-400" />
        </div>
      </ScreenHeader>

      <div className="space-y-3 p-5">
        <div className="flex items-center gap-3 rounded-xl border border-mint-500/20 bg-gradient-to-r from-mint-500/10 to-transparent p-3">
          <Zap size={18} className="shrink-0 text-mint-400" />
          <p className="text-xs leading-relaxed text-fog-300">
            <strong className="text-white">Búsqueda visual:</strong> sube una foto de lo que quieres
            y la IA encuentra profesionales con trabajos similares verificados.
          </p>
        </div>

        {results.map(pro => (
          <button key={pro.id} onClick={() => onOpenPro(pro.id)}
            className="anim-rise flex w-full items-center gap-4 rounded-2xl border border-ink-800 bg-ink-900/60 p-4 text-left transition hover:border-mint-500/40 hover:bg-ink-850 active:scale-[0.99]">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl text-4xl" style={{ background: pro.cover }}>
              {pro.avatar}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-sm font-bold text-white">{pro.name}</span>
                <BadgeCheck size={14} className="shrink-0 text-mint-400" />
              </div>
              <p className="truncate text-xs text-fog-400">{pro.specialty}</p>
              <div className="mt-1 flex items-center gap-2.5 text-[10px] text-fog-500">
                <span className="flex items-center gap-0.5"><MapPin size={10} /> {pro.city}</span>
                <span>⭐ {pro.rating}</span>
                <span className="text-mint-400">{pro.verified} verificados</span>
              </div>
            </div>
            <div className="shrink-0 text-center">
              <p className="text-xl font-black text-mint-400">{pro.trustScore}</p>
              <p className="text-[8px] uppercase tracking-widest text-fog-500">Trust</p>
            </div>
          </button>
        ))}
        {results.length === 0 && (
          <p className="py-10 text-center text-sm text-fog-500">No hay profesionales con esos filtros</p>
        )}
      </div>
    </div>
  );
}
