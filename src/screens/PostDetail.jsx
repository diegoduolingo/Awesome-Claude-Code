import React, { useState } from 'react';
import { ChevronLeft, CheckCircle, Star, Camera } from 'lucide-react';
import { PROS, ASPECTOS_PRO } from '../data.js';
import { StarRow, AspectBars, Sheet, PrimaryButton, inputClass } from '../ui.jsx';

// Modal de calificación por aspectos
const ReviewSheet = ({ post, pro, onClose, onSubmitted }) => {
  const [aspects, setAspects] = useState(Object.fromEntries(ASPECTOS_PRO.map(a => [a, 0])));
  const [comment, setComment] = useState('');
  const avg = Object.values(aspects).reduce((a, b) => a + b, 0) / ASPECTOS_PRO.length;
  const rated = Object.values(aspects).every(v => v > 0);

  return (
    <Sheet onClose={onClose} title="Calificar este trabajo" subtitle={`${post.title} · ${pro.name}`}>
      <div className="space-y-5">
        {ASPECTOS_PRO.map(asp => (
          <div key={asp}>
            <div className="mb-1.5 flex justify-between">
              <span className="text-sm font-medium text-fog-100">{asp}</span>
              <span className="text-xs font-bold text-mint-400">{aspects[asp] > 0 ? `${aspects[asp]}/5` : '—'}</span>
            </div>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(s => (
                <button key={s} onClick={() => setAspects({ ...aspects, [asp]: s })}
                  className="flex-1 rounded-lg py-2 transition active:scale-90">
                  <Star size={22} className={`mx-auto ${s <= aspects[asp] ? 'fill-amber-400 text-amber-400' : 'text-ink-600'}`} />
                </button>
              ))}
            </div>
          </div>
        ))}

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-fog-100">Tu experiencia</span>
          <textarea value={comment} onChange={e => setComment(e.target.value)}
            placeholder="Cuenta cómo fue el trabajo, qué destacarías…"
            className={`${inputClass} h-24 resize-none`} />
        </label>

        <button className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink-600 py-3 text-sm text-fog-400 transition hover:border-mint-500 hover:text-mint-400">
          <Camera size={18} /> Agregar fotos
        </button>

        <PrimaryButton className="w-full" disabled={!rated} onClick={() => onSubmitted(avg)}>
          Publicar Reseña Verificada {rated && `· ${avg.toFixed(1)} ★`}
        </PrimaryButton>
        <p className="text-center text-[10px] leading-relaxed text-fog-500">
          Esta reseña quedará vinculada permanentemente a este proyecto específico
          y afectará el Trust Score del profesional.
        </p>
      </div>
    </Sheet>
  );
};

export default function PostDetail({ post, onBack, onOpenClient }) {
  const pro = PROS[post.proId];
  const [reviewOpen, setReviewOpen] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  return (
    <div className="anim-fade pb-24">
      <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-ink-800 bg-ink-950/90 px-5 py-4 backdrop-blur">
        <button onClick={onBack} className="rounded-full p-1 text-fog-400 transition hover:text-white">
          <ChevronLeft size={22} />
        </button>
        <h1 className="font-bold text-white">Reseña Verificada</h1>
      </div>

      <div className="space-y-5 p-5">
        <div className="rounded-2xl border border-ink-800 bg-ink-900/60 p-5">
          <p className="mb-1 text-xs uppercase tracking-wide text-fog-500">Proyecto</p>
          <h2 className="text-lg font-bold leading-snug text-white">{post.emoji} {post.title}</h2>
          <p className="mt-1 text-xs text-fog-400">Por {pro.name} · {pro.city}</p>
          <div className="mt-2 flex items-center gap-2">
            <CheckCircle size={15} className="text-mint-400" />
            <span className="text-xs font-medium text-mint-300">Verificado por el cliente</span>
          </div>
        </div>

        {post.review && (
          <div className="rounded-2xl border border-ink-800 bg-ink-900/60 p-5">
            <div className="mb-4 flex items-center justify-between">
              <button onClick={() => post.review.clientId && onOpenClient?.(post.review.clientId)} className="text-left">
                <p className="font-bold text-white">{post.review.client}</p>
                <p className="text-xs text-fog-400">Cliente verificado · Ver perfil</p>
              </button>
              <div className="text-center">
                <p className="text-3xl font-black text-amber-400">{post.review.rating.toFixed(1)}</p>
                <StarRow value={post.review.rating} size={13} />
              </div>
            </div>
            <AspectBars aspects={post.review.aspects} />
            <p className="mt-5 text-sm italic leading-relaxed text-fog-300">“{post.review.comment}”</p>
          </div>
        )}

        {submitted ? (
          <div className="anim-rise rounded-2xl border border-mint-500/30 bg-mint-500/10 p-5 text-center">
            <CheckCircle size={32} className="mx-auto text-mint-400" />
            <p className="mt-2 font-bold text-white">Reseña publicada: {submitted.toFixed(1)} ★</p>
            <p className="mt-1 text-xs text-fog-400">Quedó vinculada al proyecto verificado y ya afecta el Trust Score de {pro.name.split(' ')[0]}.</p>
          </div>
        ) : (
          <button onClick={() => setReviewOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-mint-500 py-4 font-black text-ink-950 shadow-lg shadow-mint-500/20 transition hover:bg-mint-400 active:scale-[0.98]">
            <Star size={18} /> Calificar este trabajo
          </button>
        )}
      </div>

      {reviewOpen && (
        <ReviewSheet post={post} pro={pro} onClose={() => setReviewOpen(false)}
          onSubmitted={avg => { setReviewOpen(false); setSubmitted(avg); }} />
      )}
    </div>
  );
}
