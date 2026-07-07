import React, { useState } from 'react';
import {
  ChevronLeft, BadgeCheck, MapPin, Clock, Shield, CheckCircle,
  Award, Camera, Lock, Star, Pencil,
} from 'lucide-react';
import { FEED_POSTS } from '../data.js';
import { TrustRing, StarRow, StatCard } from '../ui.jsx';

export default function ProProfile({ pro, isOwn, following, onToggleFollow, onBack, onChat, onOpenPost }) {
  const [tab, setTab] = useState('portafolio');
  const proWorks = FEED_POSTS.filter(p => p.proId === pro.id && p.type !== 'consejo');
  const reviews = proWorks.filter(p => p.review).map(p => ({ ...p.review, project: p.title, post: p }));

  return (
    <div className="anim-fade pb-24">
      {/* Cover */}
      <div className="relative h-36" style={{ background: pro.cover }}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink-950/70" />
        {onBack && (
          <button onClick={onBack} aria-label="Volver" className="absolute left-4 top-4 rounded-full bg-black/40 p-2 text-white backdrop-blur">
            <ChevronLeft size={18} />
          </button>
        )}
      </div>

      <div className="relative z-10 -mt-10 px-5">
        <div className="flex items-end justify-between">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-ink-950 bg-ink-800 text-5xl shadow-xl">
            {pro.avatar}
          </div>
          <TrustRing score={pro.trustScore} size={72} />
        </div>

        <div className="mt-3">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">{pro.name}</h1>
            <BadgeCheck size={18} className="text-mint-400" />
          </div>
          <p className="text-sm text-fog-400">{pro.specialty}</p>
          <div className="mt-1.5 flex items-center gap-3 text-xs text-fog-500">
            <span className="flex items-center gap-1"><MapPin size={11} /> {pro.city}</span>
            <span>{pro.years} {pro.years === 1 ? 'año' : 'años'} exp.</span>
            <span className="rounded-md px-2 py-0.5 font-black" style={{ background: pro.levelColor + '22', color: pro.levelColor }}>
              {pro.level}
            </span>
          </div>
        </div>

        {pro.bio && <p className="mt-3 text-sm leading-relaxed text-fog-300">{pro.bio}</p>}

        <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-ink-700 bg-ink-850 py-3 text-sm text-fog-300 transition hover:border-mint-500">
          ▶️ Ver video presentación (45 seg)
        </button>

        <div className="mt-4 grid grid-cols-4 gap-2">
          <StatCard value={pro.works} label="Trabajos" />
          <StatCard value={pro.verified} label="Verificados" highlight />
          <StatCard value={pro.recurrent} label="Recurrentes" />
          <StatCard value={pro.followers} label="Seguidores" />
        </div>

        <div className="mt-3 flex gap-4 text-xs">
          <div className="flex items-center gap-1.5 text-fog-400">
            <Clock size={13} className="text-mint-400" /> Responde en {pro.responseTime}
          </div>
          <div className="flex items-center gap-1.5 text-fog-400">
            <StarRow value={pro.rating} size={12} /> {pro.rating > 0 ? `${pro.rating} (${pro.totalReviews})` : 'Sin reseñas aún'}
          </div>
        </div>

        {/* Identidad garantizada */}
        <div className="mt-4 rounded-2xl border border-ink-800 bg-ink-900/60 p-4">
          <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-white">
            <Shield size={14} className="text-mint-400" /> Identidad Garantizada
          </p>
          <div className="grid grid-cols-2 gap-2 text-[11px] text-fog-300">
            <span className="flex items-center gap-1.5"><CheckCircle size={12} className="shrink-0 text-mint-400" /> Cédula validada con IA</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={12} className="shrink-0 text-mint-400" /> Selfie biométrica</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={12} className="shrink-0 text-mint-400" /> {pro.arrivals} llegadas verificadas</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={12} className="shrink-0 text-mint-400" /> 0 alertas de sustitución</span>
          </div>
        </div>

        {pro.certs?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {pro.certs.map(c => (
              <span key={c} className="flex items-center gap-1 rounded-full border border-ink-700 bg-ink-850 px-2.5 py-1 text-[10px] text-fog-300">
                <Award size={11} className="text-amber-400" /> {c}
              </span>
            ))}
          </div>
        )}

        {/* Acciones */}
        {isOwn ? (
          <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-ink-700 bg-ink-850 py-3.5 text-sm font-bold text-fog-300 transition hover:border-ink-600">
            <Pencil size={15} /> Editar mi perfil
          </button>
        ) : (
          <>
            <div className="mt-4 flex gap-2">
              <button onClick={onToggleFollow}
                className={`flex-1 rounded-2xl py-3.5 text-sm font-bold transition active:scale-[0.98] ${
                  following ? 'border border-ink-600 bg-ink-850 text-fog-300' : 'bg-white text-ink-950'}`}>
                {following ? '✓ Siguiendo' : '+ Seguir'}
              </button>
              <button onClick={onChat}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-mint-500 py-3.5 text-sm font-black text-ink-950 shadow-lg shadow-mint-500/20 transition hover:bg-mint-400 active:scale-[0.98]">
                <Lock size={14} /> Contactar
              </button>
            </div>
            <p className="mt-2 flex items-center justify-center gap-1 text-center text-[10px] text-fog-500">
              <Shield size={10} /> Datos de contacto protegidos · Todo ocurre dentro de TrustPro
            </p>
          </>
        )}

        {/* Tabs */}
        <div className="mt-6 flex rounded-xl border border-ink-800 bg-ink-900 p-1">
          {[['portafolio', 'Portafolio'], ['resenas', `Reseñas (${reviews.length})`]].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)}
              className={`flex-1 rounded-lg py-2 text-xs font-bold transition ${
                tab === id ? 'bg-ink-700 text-white' : 'text-fog-500'}`}>
              {label}
            </button>
          ))}
        </div>

        {tab === 'portafolio' && (
          <div className="anim-rise mt-4">
            {proWorks.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-ink-700 p-8 text-center">
                <Camera size={28} className="mx-auto text-fog-500" />
                <p className="mt-3 text-sm font-bold text-fog-300">Aún no hay trabajos publicados</p>
                <p className="mt-1 text-xs text-fog-500">
                  {isOwn ? 'Publica tu primer antes/después para empezar a construir tu Trust Score.' : 'Este profesional todavía no publica trabajos.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1">
                {[...proWorks, ...proWorks, ...proWorks].slice(0, 9).map((w, i) => (
                  <button key={i} onClick={() => onOpenPost(w)}
                    className="relative flex aspect-square items-center justify-center rounded-md bg-ink-800 text-4xl transition hover:opacity-80">
                    {w.after || w.emoji}
                    {w.verified && <CheckCircle size={13} className="absolute right-1.5 top-1.5 rounded-full bg-ink-950 text-mint-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'resenas' && (
          <div className="anim-rise mt-4 space-y-3">
            {reviews.length === 0 && (
              <p className="py-8 text-center text-sm text-fog-500">Sin reseñas todavía</p>
            )}
            {reviews.map((r, i) => (
              <div key={i} className="rounded-2xl border border-ink-800 bg-ink-900/60 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-white">{r.client}</p>
                    <p className="text-[10px] text-fog-500">{r.project}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-amber-400">{r.rating}</p>
                    <StarRow value={r.rating} size={11} />
                  </div>
                </div>
                <p className="text-xs italic leading-relaxed text-fog-300">“{r.comment}”</p>
                <button onClick={() => onOpenPost(r.post)}
                  className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-mint-400">
                  <Star size={10} /> Ver evaluación por aspectos
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
