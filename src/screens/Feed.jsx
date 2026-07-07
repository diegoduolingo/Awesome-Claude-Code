import React from 'react';
import {
  Shield, Heart, MessageCircle, Bookmark, Share2, CheckCircle,
  Clock, ChevronRight, BadgeCheck,
} from 'lucide-react';
import { PROS, FEED_POSTS } from '../data.js';
import { Avatar, StarRow, ScreenHeader, Logo } from '../ui.jsx';

// Post tipo antes/después con reseña vinculada
const ProjectPost = ({ post, pro, onOpenPro, onOpenPost, liked, saved, onLike, onSave }) => (
  <article className="py-5">
    <button onClick={() => onOpenPro(pro.id)} className="mb-3 flex w-full items-center gap-3 px-5 text-left">
      <Avatar emoji={pro.avatar} ring />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-bold text-white">{pro.name}</span>
          <BadgeCheck size={15} className="shrink-0 text-mint-400" />
          <span className="shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-black"
            style={{ background: pro.levelColor + '22', color: pro.levelColor }}>{pro.level}</span>
        </div>
        <p className="truncate text-xs text-fog-400">{pro.specialty} · {pro.city}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-sm font-black text-mint-400">{pro.trustScore}</p>
        <p className="text-[9px] uppercase tracking-widest text-fog-500">Trust</p>
      </div>
    </button>

    <div className="grid grid-cols-2 gap-0.5">
      <div className="relative flex aspect-square flex-col items-center justify-center bg-gradient-to-br from-ink-800 to-ink-900">
        <span className="mb-2 text-6xl opacity-70 grayscale-[40%]">{post.before}</span>
        <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2 py-1 text-[10px] font-bold text-white backdrop-blur">ANTES</span>
      </div>
      <div className="relative flex aspect-square flex-col items-center justify-center" style={{ background: pro.cover }}>
        <span className="mb-2 text-6xl drop-shadow-lg">{post.after}</span>
        <span className="absolute right-3 top-3 rounded-md bg-mint-500 px-2 py-1 text-[10px] font-black text-ink-950">DESPUÉS</span>
      </div>
    </div>

    {post.verified && (
      <div className="mx-5 mt-3 flex items-center gap-2 rounded-xl border border-mint-500/25 bg-mint-500/10 px-3 py-2">
        <CheckCircle size={16} className="shrink-0 text-mint-400" />
        <p className="text-xs text-mint-200"><strong>Proyecto Verificado</strong> — el cliente confirmó este trabajo</p>
      </div>
    )}

    <div className="mt-3 px-5">
      <h3 className="font-bold leading-snug text-white">{post.emoji} {post.title}</h3>
      <div className="mt-2 flex gap-4 text-[11px] text-fog-400">
        <span className="flex items-center gap-1"><Clock size={12} /> {post.duration}</span>
        <span>💰 {post.budget}</span>
      </div>
      <p className="mt-1 text-[11px] text-fog-500">Materiales: {post.materials}</p>
    </div>

    {post.review && (
      <button onClick={() => onOpenPost(post)}
        className="mx-5 mt-3 w-[calc(100%-2.5rem)] rounded-xl bg-ink-850 p-3.5 text-left transition hover:bg-ink-800">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs font-bold text-fog-300">⭐ Reseña de {post.review.client}</span>
          <StarRow value={post.review.rating} size={12} />
        </div>
        <p className="line-clamp-2 text-xs text-fog-400">“{post.review.comment}”</p>
        <span className="mt-1.5 flex items-center gap-1 text-[10px] font-semibold text-mint-400">
          Ver evaluación por aspectos <ChevronRight size={11} />
        </span>
      </button>
    )}

    <PostActions post={post} liked={liked} saved={saved} onLike={onLike} onSave={onSave} />
  </article>
);

// Post tipo consejo
const TipPost = ({ post, pro, onOpenPro, liked, saved, onLike, onSave }) => (
  <article className="py-5">
    <button onClick={() => onOpenPro(pro.id)} className="mb-3 flex w-full items-center gap-3 px-5 text-left">
      <Avatar emoji={pro.avatar} ring />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-bold text-white">{pro.name}</span>
          <BadgeCheck size={15} className="shrink-0 text-mint-400" />
        </div>
        <p className="truncate text-xs text-fog-400">{pro.specialty} · {pro.city}</p>
      </div>
    </button>
    <div className="mx-5 rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-orange-500/5 p-5">
      <span className="text-3xl">{post.emoji}</span>
      <p className="mt-2 font-bold leading-snug text-white">{post.title}</p>
      <p className="mt-2 text-sm leading-relaxed text-fog-300">{post.body}</p>
    </div>
    <PostActions post={post} liked={liked} saved={saved} onLike={onLike} onSave={onSave} />
  </article>
);

const PostActions = ({ post, liked, saved, onLike, onSave }) => (
  <div className="mt-3 flex items-center justify-between px-5">
    <div className="flex gap-5">
      <button onClick={onLike} className="flex items-center gap-1.5 transition active:scale-90">
        <Heart size={22} className={liked ? 'fill-red-500 text-red-500' : 'text-fog-400'} />
        <span className="text-xs text-fog-400">{post.likes + (liked ? 1 : 0)}</span>
      </button>
      <button className="flex items-center gap-1.5 text-fog-400">
        <MessageCircle size={22} />
        <span className="text-xs">{post.comments}</span>
      </button>
      <button className="text-fog-400"><Share2 size={22} /></button>
    </div>
    <button onClick={onSave} className="transition active:scale-90">
      <Bookmark size={22} className={saved ? 'fill-mint-400 text-mint-400' : 'text-fog-400'} />
    </button>
  </div>
);

export default function Feed({ likes, saves, toggleLike, toggleSave, onOpenPro, onOpenPost }) {
  const topPros = Object.values(PROS).sort((a, b) => b.trustScore - a.trustScore);

  return (
    <div className="anim-fade pb-24">
      <ScreenHeader className="flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-1.5 rounded-full border border-mint-500/30 bg-mint-500/10 px-3 py-1">
          <Shield size={13} className="text-mint-400" />
          <span className="text-xs font-bold text-mint-400">Confianza Verificada</span>
        </div>
      </ScreenHeader>

      {/* Destacados de la semana */}
      <div className="border-b border-ink-800 py-4">
        <p className="mb-3 px-5 text-xs font-bold uppercase tracking-wider text-fog-500">Destacados de la semana</p>
        <div className="no-scrollbar flex gap-4 overflow-x-auto px-5">
          {topPros.map(pro => (
            <button key={pro.id} onClick={() => onOpenPro(pro.id)} className="flex w-16 shrink-0 flex-col items-center gap-1.5">
              <div className="rounded-2xl p-0.5" style={{ background: `linear-gradient(135deg, #34d399, ${pro.levelColor})` }}>
                <div className="flex h-14 w-14 items-center justify-center rounded-[14px] bg-ink-900 text-3xl">{pro.avatar}</div>
              </div>
              <span className="w-full truncate text-center text-[10px] text-fog-400">{pro.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-ink-800">
        {FEED_POSTS.map(post => {
          const pro = PROS[post.proId];
          const shared = {
            post, pro, onOpenPro, onOpenPost,
            liked: !!likes[post.id], saved: !!saves[post.id],
            onLike: () => toggleLike(post.id), onSave: () => toggleSave(post.id),
          };
          return post.type === 'consejo'
            ? <TipPost key={post.id} {...shared} />
            : <ProjectPost key={post.id} {...shared} />;
        })}
      </div>
    </div>
  );
}
