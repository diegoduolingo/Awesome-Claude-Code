import React from 'react';
import {
  ChevronLeft, BadgeCheck, MapPin, Shield, CheckCircle, Pencil, Handshake,
} from 'lucide-react';
import { PROS } from '../data.js';
import { TrustRing, StarRow, StatCard, AspectBars, Avatar } from '../ui.jsx';

// Perfil del cliente: reputación bilateral — los profesionales lo califican a él
export default function ClientProfile({ client, isOwn, onBack, onOpenPro }) {
  const reviews = client.reviewsFromPros ?? [];

  return (
    <div className="anim-fade pb-24">
      <div className="relative h-36" style={{ background: client.cover }}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink-950/70" />
        {onBack && (
          <button onClick={onBack} className="absolute left-4 top-4 rounded-full bg-black/40 p-2 text-white backdrop-blur">
            <ChevronLeft size={18} />
          </button>
        )}
      </div>

      <div className="relative z-10 -mt-10 px-5">
        <div className="flex items-end justify-between">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-ink-950 bg-ink-800 text-5xl shadow-xl">
            {client.avatar}
          </div>
          <TrustRing score={client.clientScore} size={72} label="Cliente" />
        </div>

        <div className="mt-3">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">{client.name}</h1>
            <BadgeCheck size={18} className="text-mint-400" />
          </div>
          <div className="mt-1 flex items-center gap-3 text-xs text-fog-500">
            <span className="flex items-center gap-1"><MapPin size={11} /> {client.city}</span>
            <span>Miembro desde {client.memberSince}</span>
            <span className="rounded-md bg-sky-500/15 px-2 py-0.5 font-black text-sky-300">Cliente</span>
          </div>
        </div>

        {client.bio && <p className="mt-3 text-sm leading-relaxed text-fog-300">{client.bio}</p>}

        <div className="mt-4 grid grid-cols-3 gap-2">
          <StatCard value={client.hires} label="Contrataciones" />
          <StatCard value={reviews.length} label="Reseñas de pros" highlight />
          <StatCard value={client.repeatPros} label="Pros recurrentes" />
        </div>

        <div className="mt-4 rounded-2xl border border-ink-800 bg-ink-900/60 p-4">
          <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-white">
            <Shield size={14} className="text-mint-400" /> Cliente Verificado
          </p>
          <div className="grid grid-cols-2 gap-2 text-[11px] text-fog-300">
            <span className="flex items-center gap-1.5"><CheckCircle size={12} className="shrink-0 text-mint-400" /> Cédula validada</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={12} className="shrink-0 text-mint-400" /> Pagos dentro de la app</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={12} className="shrink-0 text-mint-400" /> Dirección confirmada</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={12} className="shrink-0 text-mint-400" /> 0 disputas abiertas</span>
          </div>
        </div>

        {isOwn && (
          <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-ink-700 bg-ink-850 py-3.5 text-sm font-bold text-fog-300 transition hover:border-ink-600">
            <Pencil size={15} /> Editar mi perfil
          </button>
        )}

        {/* Reputación bilateral */}
        <div className="mt-6">
          <h2 className="mb-1 flex items-center gap-2 font-bold text-white">
            <Handshake size={16} className="text-mint-400" /> Lo que dicen los profesionales
          </h2>
          <p className="mb-4 text-xs leading-relaxed text-fog-500">
            En TrustPro la confianza va en ambos sentidos: después de cada trabajo,
            el profesional también califica al cliente.
          </p>

          {reviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-ink-700 p-8 text-center">
              <Handshake size={28} className="mx-auto text-fog-500" />
              <p className="mt-3 text-sm font-bold text-fog-300">Aún sin reseñas de profesionales</p>
              <p className="mt-1 text-xs text-fog-500">
                {isOwn ? 'Cuando contrates tu primer trabajo, el profesional podrá calificarte.' : 'Este cliente todavía no tiene trabajos calificados.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {reviews.map((r, i) => {
                const pro = PROS[r.proId];
                return (
                  <div key={i} className="rounded-2xl border border-ink-800 bg-ink-900/60 p-4">
                    <button onClick={() => pro && onOpenPro?.(pro.id)} className="mb-3 flex w-full items-center gap-3 text-left">
                      <Avatar emoji={pro?.avatar ?? '🛠️'} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1">
                          <span className="truncate text-sm font-bold text-white">{pro?.name ?? 'Profesional'}</span>
                          <BadgeCheck size={13} className="shrink-0 text-mint-400" />
                        </div>
                        <p className="truncate text-[10px] text-fog-500">{r.project}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-lg font-black text-amber-400">{r.rating}</p>
                        <StarRow value={r.rating} size={11} />
                      </div>
                    </button>
                    <AspectBars aspects={r.aspects} />
                    <p className="mt-3 text-xs italic leading-relaxed text-fog-300">“{r.comment}”</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
