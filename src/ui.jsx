import React from 'react';
import { createPortal } from 'react-dom';
import { Star, BadgeCheck, X } from 'lucide-react';

// Anillo de Trust Score con trazo animado
export const TrustRing = ({ score, size = 80, label = 'Trust' }) => {
  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  const color = score >= 90 ? '#34d399' : score >= 70 ? '#fbbf24' : '#f87171';
  return (
    <div className="anim-ring relative" style={{ width: size, height: size, '--ring-c': c }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1c2d4a" strokeWidth="5" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="5"
          strokeDasharray={c} strokeDashoffset={c - (score / 100) * c} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-black text-white leading-none" style={{ fontSize: size / 3.6 }}>{score}</span>
        <span className="text-fog-500 uppercase tracking-widest" style={{ fontSize: Math.max(7, size / 10) }}>{label}</span>
      </div>
    </div>
  );
};

export const StarRow = ({ value, size = 14 }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map(i => (
      <Star key={i} size={size} className={i <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'text-ink-600'} />
    ))}
  </div>
);

// Barras de calificación por aspecto
export const AspectBars = ({ aspects }) => (
  <div className="space-y-3">
    {Object.entries(aspects).map(([asp, val]) => (
      <div key={asp}>
        <div className="mb-1 flex justify-between text-xs">
          <span className="text-fog-300">{asp}</span>
          <span className="font-bold text-amber-400">{val}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-ink-700">
          <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all"
            style={{ width: `${(val / 5) * 100}%` }} />
        </div>
      </div>
    ))}
  </div>
);

// Avatar emoji sobre superficie
export const Avatar = ({ emoji, size = 'md', ring = false, cover }) => {
  const dims = { sm: 'h-10 w-10 text-xl rounded-xl', md: 'h-12 w-12 text-2xl rounded-xl', lg: 'h-16 w-16 text-4xl rounded-2xl', xl: 'h-20 w-20 text-5xl rounded-2xl' }[size];
  return (
    <div className={`${dims} flex shrink-0 items-center justify-center bg-ink-800 ${ring ? 'border-2 border-mint-500/40' : 'border border-ink-700'}`}
      style={cover ? { background: cover } : undefined}>
      {emoji}
    </div>
  );
};

// Nombre + insignia de verificación + nivel
export const NameLine = ({ name, verified = true, level, levelColor, size = 'sm' }) => (
  <div className="flex items-center gap-1.5">
    <span className={`font-bold text-white ${size === 'lg' ? 'text-xl' : 'text-sm'} truncate`}>{name}</span>
    {verified && <BadgeCheck size={size === 'lg' ? 18 : 15} className="shrink-0 text-mint-400" />}
    {level && (
      <span className="shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-black"
        style={{ background: levelColor + '22', color: levelColor }}>{level}</span>
    )}
  </div>
);

// Chip seleccionable (oficios, avatares, etc.)
export const Chip = ({ selected, onClick, children, className = '' }) => (
  <button type="button" onClick={onClick}
    className={`rounded-full border px-3.5 py-2 text-sm font-medium transition active:scale-95 ${
      selected
        ? 'border-mint-500 bg-mint-500/15 text-mint-300'
        : 'border-ink-700 bg-ink-850 text-fog-400 hover:border-ink-600'
    } ${className}`}>
    {children}
  </button>
);

export const PrimaryButton = ({ children, className = '', ...props }) => (
  <button {...props}
    className={`rounded-2xl bg-mint-500 py-4 font-black text-ink-950 shadow-lg shadow-mint-500/20 transition hover:bg-mint-400 active:scale-[0.98] disabled:opacity-40 disabled:shadow-none ${className}`}>
    {children}
  </button>
);

export const GhostButton = ({ children, className = '', ...props }) => (
  <button {...props}
    className={`rounded-2xl border border-ink-700 bg-ink-850 py-3.5 font-bold text-fog-300 transition hover:border-ink-600 active:scale-[0.98] ${className}`}>
    {children}
  </button>
);

// Campo de formulario con etiqueta
export const Field = ({ label, hint, children }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-semibold text-fog-300">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-[11px] text-fog-500">{hint}</span>}
  </label>
);

export const inputClass =
  'w-full rounded-xl border border-ink-700 bg-ink-850 px-4 py-3 text-sm text-white placeholder-fog-500 outline-none transition focus:border-mint-500';

// Hoja modal inferior — via portal para quedar siempre sobre la navegación,
// fuera de los stacking contexts que crean los contenedores animados
export const Sheet = ({ onClose, title, subtitle, children }) => createPortal(
  <div className="anim-fade fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-4">
    <div className="anim-sheet max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-ink-700 bg-ink-900 sm:rounded-3xl">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink-800 bg-ink-900/95 p-5 backdrop-blur">
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-white">{title}</h2>
          {subtitle && <p className="truncate text-xs text-fog-400">{subtitle}</p>}
        </div>
        <button onClick={onClose} className="shrink-0 rounded-full p-1.5 text-fog-400 transition hover:bg-ink-800 hover:text-white">
          <X size={20} />
        </button>
      </div>
      <div className="p-5">{children}</div>
    </div>
  </div>,
  document.body
);

// Encabezado fijo de pantalla
export const ScreenHeader = ({ children, className = '' }) => (
  <div className={`sticky top-0 z-30 border-b border-ink-800 bg-ink-950/90 px-5 py-4 backdrop-blur ${className}`}>
    {children}
  </div>
);

export const Logo = ({ size = 'md' }) => (
  <span className={`font-black tracking-tight text-white ${size === 'lg' ? 'text-4xl' : 'text-2xl'}`}>
    Trust<span className="text-mint-400">Pro</span>
  </span>
);

// Métrica compacta para grillas de perfil
export const StatCard = ({ value, label, highlight }) => (
  <div className={`rounded-xl p-2.5 text-center ${highlight ? 'border border-mint-500/30 bg-mint-500/10' : 'bg-ink-850'}`}>
    <p className={`text-lg font-black ${highlight ? 'text-mint-400' : 'text-white'}`}>{value}</p>
    <p className="text-[9px] uppercase tracking-wide text-fog-500">{label}</p>
  </div>
);
