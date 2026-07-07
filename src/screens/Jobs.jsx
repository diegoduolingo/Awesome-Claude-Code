import React, { useState } from 'react';
import { Plus, MapPin, Clock, BadgeCheck, Send, CheckCircle, FileText } from 'lucide-react';
import { CLIENTES, OFICIOS, oficioInfo, CIUDADES } from '../data.js';
import { ScreenHeader, Sheet, PrimaryButton, Field, inputClass, Chip, Avatar } from '../ui.jsx';

// Formulario para que un cliente publique una solicitud
const NewJobSheet = ({ user, onClose, onPublish }) => {
  const [form, setForm] = useState({ title: '', oficio: null, description: '', budget: '', urgency: 'Esta semana', city: user.city });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const valid = form.title.trim().length >= 8 && form.oficio && form.description.trim().length >= 15;

  return (
    <Sheet onClose={onClose} title="Publicar solicitud" subtitle="Los profesionales verificados te enviarán cotizaciones">
      <div className="space-y-5">
        <Field label="¿Qué necesitas?">
          <input className={inputClass} value={form.title} onChange={e => set('title', e.target.value)}
            placeholder="Ej: Pintar apartamento de 85 m²" autoFocus />
        </Field>
        <Field label="Categoría">
          <div className="flex flex-wrap gap-2">
            {OFICIOS.map(o => (
              <Chip key={o.id} selected={form.oficio === o.id} onClick={() => set('oficio', o.id)} className="!py-1.5 text-xs">
                {o.emoji} {o.label}
              </Chip>
            ))}
          </div>
        </Field>
        <Field label="Describe el trabajo" hint="Entre más detalle, mejores cotizaciones recibirás.">
          <textarea className={`${inputClass} h-24 resize-none`} value={form.description}
            onChange={e => set('description', e.target.value)}
            placeholder="Estado actual, medidas, materiales, horarios disponibles…" />
        </Field>
        <Field label="Presupuesto estimado (opcional)">
          <input className={inputClass} value={form.budget} onChange={e => set('budget', e.target.value)}
            placeholder="Ej: $2M – $4M COP" />
        </Field>
        <Field label="¿Para cuándo?">
          <div className="flex flex-wrap gap-2">
            {['Urgente (hoy)', 'Esta semana', 'Próximos 15 días', 'Sin afán'].map(u => (
              <Chip key={u} selected={form.urgency === u} onClick={() => set('urgency', u)} className="!py-1.5 text-xs">{u}</Chip>
            ))}
          </div>
        </Field>
        <Field label="Ciudad">
          <div className="flex flex-wrap gap-2">
            {CIUDADES.slice(0, 5).map(c => (
              <Chip key={c} selected={form.city === c} onClick={() => set('city', c)} className="!py-1.5 text-xs">{c}</Chip>
            ))}
          </div>
        </Field>
        <PrimaryButton className="w-full" disabled={!valid}
          onClick={() => onPublish({
            id: `s${Date.now()}`, clientId: user.id, oficio: form.oficio,
            title: form.title.trim(), description: form.description.trim(),
            budget: form.budget.trim() || 'A convenir', urgency: form.urgency,
            city: form.city, posted: 'Ahora', quotes: 0, mine: true,
          })}>
          Publicar solicitud
        </PrimaryButton>
      </div>
    </Sheet>
  );
};

// Hoja para que un profesional cotice
const QuoteSheet = ({ job, onClose, onSent }) => {
  const [price, setPrice] = useState('');
  const [message, setMessage] = useState('');
  return (
    <Sheet onClose={onClose} title="Enviar cotización" subtitle={job.title}>
      <div className="space-y-5">
        <Field label="Tu precio">
          <input className={inputClass} value={price} onChange={e => setPrice(e.target.value)}
            placeholder="Ej: $3.2M COP (mano de obra + materiales)" autoFocus />
        </Field>
        <Field label="Mensaje al cliente" hint="Explica qué incluye, tiempos y por qué eres la mejor opción.">
          <textarea className={`${inputClass} h-28 resize-none`} value={message} onChange={e => setMessage(e.target.value)}
            placeholder="Hola, revisé tu solicitud y puedo…" />
        </Field>
        <div className="rounded-xl border border-mint-500/20 bg-mint-500/5 p-3 text-[11px] leading-relaxed text-fog-300">
          🛡️ El cliente verá tu Trust Score y portafolio verificado junto a tu cotización.
          El pago se libera solo cuando el trabajo esté confirmado.
        </div>
        <PrimaryButton className="w-full" disabled={!price.trim() || message.trim().length < 10}
          onClick={onSent}>
          <span className="flex items-center justify-center gap-2"><Send size={16} /> Enviar cotización</span>
        </PrimaryButton>
      </div>
    </Sheet>
  );
};

export default function Jobs({ user, jobs, onAddJob, onOpenClient }) {
  const isPro = user.role === 'pro';
  const [newOpen, setNewOpen] = useState(false);
  const [quoteJob, setQuoteJob] = useState(null);
  const [quoted, setQuoted] = useState({});

  // El pro ve primero las solicitudes de su oficio
  const sorted = [...jobs].sort((a, b) => {
    if (isPro) return (b.oficio === user.oficio) - (a.oficio === user.oficio);
    return (b.mine ? 1 : 0) - (a.mine ? 1 : 0);
  });

  return (
    <div className="anim-fade pb-24">
      <ScreenHeader className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-white">Solicitudes</h1>
          <p className="text-xs text-fog-400">
            {isPro ? 'Trabajos publicados por clientes verificados' : 'Publica lo que necesitas y recibe cotizaciones'}
          </p>
        </div>
        {!isPro && (
          <button onClick={() => setNewOpen(true)}
            className="flex items-center gap-1.5 rounded-xl bg-mint-500 px-3.5 py-2.5 text-sm font-black text-ink-950 shadow-lg shadow-mint-500/20 transition hover:bg-mint-400 active:scale-95">
            <Plus size={16} /> Publicar
          </button>
        )}
      </ScreenHeader>

      <div className="space-y-3 p-5">
        {sorted.map(job => {
          const client = job.clientId === user.id ? user : CLIENTES[job.clientId];
          const of = oficioInfo(job.oficio);
          const mine = job.clientId === user.id;
          const match = isPro && job.oficio === user.oficio;
          return (
            <div key={job.id}
              className={`anim-rise rounded-2xl border p-4 ${mine
                ? 'border-sky-500/30 bg-sky-500/5'
                : match ? 'border-mint-500/30 bg-mint-500/5' : 'border-ink-800 bg-ink-900/60'}`}>
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-ink-800 px-2.5 py-1 text-[10px] font-bold text-fog-300">
                  {of.emoji} {of.label}
                </span>
                <span className="text-[10px] text-fog-500">{job.posted}</span>
              </div>
              {mine && <p className="mt-2 text-[10px] font-black uppercase tracking-wider text-sky-400">Tu solicitud</p>}
              {match && !mine && <p className="mt-2 text-[10px] font-black uppercase tracking-wider text-mint-400">Coincide con tu oficio</p>}
              <h3 className="mt-1 font-bold leading-snug text-white">{job.title}</h3>
              <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-fog-400">{job.description}</p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-fog-400">
                <span>💰 {job.budget}</span>
                <span className="flex items-center gap-1"><Clock size={11} /> {job.urgency}</span>
                <span className="flex items-center gap-1"><MapPin size={11} /> {job.city}</span>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-ink-800 pt-3">
                <button onClick={() => !mine && client && onOpenClient?.(client.id)} className="flex items-center gap-2 text-left">
                  <Avatar emoji={client?.avatar ?? '🙂'} size="sm" />
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-bold text-white">{client?.name ?? 'Cliente'}</span>
                      <BadgeCheck size={12} className="text-mint-400" />
                    </div>
                    <span className="text-[10px] text-fog-500">Cliente {client?.clientScore ?? '—'} · {job.quotes} cotizaciones</span>
                  </div>
                </button>

                {isPro && !mine && (
                  quoted[job.id] ? (
                    <span className="flex items-center gap-1 rounded-xl border border-mint-500/30 bg-mint-500/10 px-3 py-2 text-xs font-bold text-mint-300">
                      <CheckCircle size={14} /> Cotizado
                    </span>
                  ) : (
                    <button onClick={() => setQuoteJob(job)}
                      className="rounded-xl bg-mint-500 px-3.5 py-2 text-xs font-black text-ink-950 transition hover:bg-mint-400 active:scale-95">
                      Cotizar
                    </button>
                  )
                )}
                {mine && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-sky-300">
                    <FileText size={12} /> {job.quotes === 0 ? 'Esperando cotizaciones' : `${job.quotes} recibidas`}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {newOpen && (
        <NewJobSheet user={user} onClose={() => setNewOpen(false)}
          onPublish={job => { onAddJob(job); setNewOpen(false); }} />
      )}
      {quoteJob && (
        <QuoteSheet job={quoteJob} onClose={() => setQuoteJob(null)}
          onSent={() => { setQuoted(q => ({ ...q, [quoteJob.id]: true })); setQuoteJob(null); }} />
      )}
    </div>
  );
}
