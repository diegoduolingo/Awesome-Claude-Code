import React, { useEffect, useState } from 'react';
import {
  Shield, BadgeCheck, Star, Search, ChevronLeft, CheckCircle,
  Briefcase, Sparkles, Lock, Camera, CreditCard, MapPin,
} from 'lucide-react';
import { CIUDADES, OFICIOS, AVATARES_PRO, AVATARES_CLIENTE, nivelPorScore } from '../data.js';
import { Logo, Chip, PrimaryButton, GhostButton, Field, inputClass, TrustRing } from '../ui.jsx';

const COVERS = [
  'linear-gradient(135deg, #0d3b2e 0%, #1a5c47 60%, #2a7d5f 100%)',
  'linear-gradient(135deg, #1e2a5c 0%, #31479c 60%, #4661c4 100%)',
  'linear-gradient(135deg, #4a1d3d 0%, #7c2d5e 60%, #a8447f 100%)',
  'linear-gradient(135deg, #4a2c0d 0%, #7c4a1a 60%, #a86a2e 100%)',
  'linear-gradient(135deg, #0c3a4a 0%, #14607c 60%, #1e88ab 100%)',
  'linear-gradient(135deg, #172554 0%, #1e3a8a 60%, #2952cc 100%)',
];

// ====== Paso 0: Bienvenida ======
const Welcome = ({ onStart }) => (
  <div className="anim-rise flex min-h-screen flex-col px-6 pb-10 pt-16">
    <div className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mint-500/15 border border-mint-500/30">
        <Shield size={20} className="text-mint-400" />
      </div>
      <Logo />
    </div>

    <div className="mt-12">
      <h1 className="text-4xl font-black leading-tight text-white">
        El profesional que necesitas,{' '}
        <span className="bg-gradient-to-r from-mint-300 to-mint-500 bg-clip-text text-transparent">
          con confianza verificada.
        </span>
      </h1>
      <p className="mt-4 text-base leading-relaxed text-fog-400">
        Conecta con maestros de obra, plomeros, electricistas y más en toda Colombia.
        Cada trabajo verificado, cada reseña real, cada llegada confirmada.
      </p>
    </div>

    <div className="mt-10 space-y-3">
      {[
        { icon: BadgeCheck, title: 'Identidad garantizada', text: 'Cédula validada con IA y selfie biométrica en cada llegada.' },
        { icon: Star, title: 'Reseñas vinculadas a trabajos reales', text: 'Nadie puede inventar reputación: cada reseña vive en un proyecto verificado.' },
        { icon: Search, title: 'Reputación en ambos sentidos', text: 'Los profesionales también califican a sus clientes.' },
      ].map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex gap-3.5 rounded-2xl border border-ink-800 bg-ink-900/60 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-500/10">
            <Icon size={19} className="text-mint-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">{title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-fog-400">{text}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-auto pt-10">
      <PrimaryButton className="w-full text-base" onClick={onStart}>Crear mi perfil</PrimaryButton>
      <p className="mt-3 text-center text-[11px] text-fog-500">Gratis para clientes · Los profesionales solo pagan cuando trabajan</p>
    </div>
  </div>
);

// ====== Paso 1: Selección de rol ======
const RoleSelect = ({ onSelect, onBack }) => (
  <div className="anim-rise flex min-h-screen flex-col px-6 pb-10 pt-8">
    <button onClick={onBack} className="mb-8 flex h-10 w-10 items-center justify-center rounded-full border border-ink-700 text-fog-400">
      <ChevronLeft size={20} />
    </button>
    <h1 className="text-3xl font-black text-white">¿Cómo quieres usar TrustPro?</h1>
    <p className="mt-2 text-sm text-fog-400">Podrás cambiar o agregar el otro rol más adelante.</p>

    <div className="mt-8 space-y-4">
      <button onClick={() => onSelect('pro')}
        className="group w-full rounded-3xl border border-ink-700 bg-gradient-to-br from-ink-850 to-ink-900 p-6 text-left transition hover:border-mint-500/50 active:scale-[0.98]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint-500/15 text-3xl">👷🏽</div>
        <h2 className="mt-4 text-xl font-black text-white">Soy profesional</h2>
        <p className="mt-1 text-sm leading-relaxed text-fog-400">
          Muestra tu trabajo, construye tu Trust Score y recibe solicitudes de clientes verificados.
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-mint-400">
          <Briefcase size={15} /> Crear perfil profesional
        </span>
      </button>

      <button onClick={() => onSelect('client')}
        className="group w-full rounded-3xl border border-ink-700 bg-gradient-to-br from-ink-850 to-ink-900 p-6 text-left transition hover:border-sky-500/50 active:scale-[0.98]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-3xl">🏠</div>
        <h2 className="mt-4 text-xl font-black text-white">Busco un servicio</h2>
        <p className="mt-1 text-sm leading-relaxed text-fog-400">
          Encuentra profesionales verificados, publica lo que necesitas y contrata con tranquilidad.
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-sky-400">
          <Sparkles size={15} /> Crear perfil de cliente
        </span>
      </button>
    </div>
  </div>
);

// ====== Barra de progreso del wizard ======
const Progress = ({ step, total }) => (
  <div className="flex gap-1.5">
    {Array.from({ length: total }, (_, i) => (
      <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i < step ? 'bg-mint-500' : 'bg-ink-700'}`} />
    ))}
  </div>
);

// ====== Verificación de identidad simulada ======
const VERIFY_STEPS = [
  { icon: CreditCard, text: 'Validando cédula con Registraduría…' },
  { icon: Camera, text: 'Comparando selfie biométrica…' },
  { icon: Shield, text: 'Consultando antecedentes…' },
];

const IdentityCheck = ({ onDone }) => {
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (done >= VERIFY_STEPS.length) {
      const t = setTimeout(onDone, 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setDone(d => d + 1), 900);
    return () => clearTimeout(t);
  }, [done, onDone]);

  return (
    <div className="anim-rise py-10 text-center">
      <div className="relative mx-auto mb-8 h-28 w-28">
        <div className="anim-pulse-ring absolute inset-0 rounded-full border-2 border-mint-500/40" />
        <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-mint-500/50 bg-mint-500/10">
          <Shield size={44} className="text-mint-400" />
        </div>
      </div>
      <h2 className="text-xl font-black text-white">Verificando tu identidad</h2>
      <p className="mt-1 text-xs text-fog-500">Simulación — en producción esto usa biometría real</p>
      <div className="mx-auto mt-8 max-w-xs space-y-3 text-left">
        {VERIFY_STEPS.map(({ icon: Icon, text }, i) => (
          <div key={text} className={`flex items-center gap-3 rounded-xl border p-3.5 transition-all duration-300 ${
            i < done ? 'border-mint-500/30 bg-mint-500/10' : 'border-ink-800 bg-ink-900 opacity-50'}`}>
            {i < done
              ? <CheckCircle size={18} className="shrink-0 text-mint-400" />
              : <Icon size={18} className="shrink-0 animate-pulse text-fog-500" />}
            <span className={`text-xs font-medium ${i < done ? 'text-mint-300' : 'text-fog-400'}`}>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ====== Wizard de creación de perfil ======
export default function Onboarding({ onComplete }) {
  const [stage, setStage] = useState('welcome'); // welcome | role | form | verify | done
  const [role, setRole] = useState(null);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '', city: 'Bogotá', avatar: '', bio: '',
    oficio: null, years: '', certs: '',
    interests: [],
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const isPro = role === 'pro';
  const avatars = isPro ? AVATARES_PRO : AVATARES_CLIENTE;
  const totalSteps = isPro ? 3 : 2;

  const buildUser = () => {
    const base = {
      id: 'me', role, name: form.name.trim(), city: form.city,
      avatar: form.avatar || avatars[0], bio: form.bio.trim(),
      cover: COVERS[Math.floor(Math.random() * COVERS.length)],
      identityVerified: true,
    };
    if (isPro) {
      const oficio = OFICIOS.find(o => o.id === form.oficio);
      return {
        ...base, oficio: form.oficio,
        specialty: oficio ? oficio.label : 'Profesional',
        years: Number(form.years) || 1,
        certs: form.certs.split(',').map(s => s.trim()).filter(Boolean),
        trustScore: 75, ...nivelPorScoreProps(75),
        rating: 0, totalReviews: 0, works: 0, verified: 0, recurrent: 0,
        followers: 0, responseTime: '—', arrivals: 0,
      };
    }
    return {
      ...base, clientScore: 80, memberSince: '2026', hires: 0, repeatPros: 0,
      interests: form.interests, reviewsFromPros: [],
    };
  };

  function nivelPorScoreProps(score) {
    const { level, color } = nivelPorScore(score);
    return { level, levelColor: color };
  }

  const stepValid = () => {
    if (step === 0) return form.name.trim().length >= 2 && form.avatar;
    if (step === 1 && isPro) return !!form.oficio && form.bio.trim().length >= 10;
    if (step === 1 && !isPro) return true;
    return true;
  };

  if (stage === 'welcome') return <Welcome onStart={() => setStage('role')} />;
  if (stage === 'role') return <RoleSelect onBack={() => setStage('welcome')} onSelect={r => { setRole(r); setStep(0); setStage('form'); }} />;

  if (stage === 'verify') {
    return (
      <div className="min-h-screen px-6 pt-16">
        <IdentityCheck onDone={() => setStage('done')} />
      </div>
    );
  }

  if (stage === 'done') {
    const user = buildUser();
    return (
      <div className="anim-rise flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="relative">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-ink-950 bg-ink-800 text-5xl shadow-2xl" style={{ background: user.cover }}>
            {user.avatar}
          </div>
          <div className="absolute -bottom-2 -right-2 rounded-full bg-mint-500 p-1.5 shadow-lg">
            <BadgeCheck size={18} className="text-ink-950" />
          </div>
        </div>
        <h1 className="mt-6 text-2xl font-black text-white">¡Bienvenido, {user.name.split(' ')[0]}!</h1>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-fog-400">
          {isPro
            ? 'Tu perfil profesional está listo. Publica tu primer trabajo verificado para empezar a construir tu Trust Score.'
            : 'Tu perfil está listo. Explora profesionales verificados o publica lo que necesitas.'}
        </p>
        <div className="mt-8">
          <TrustRing score={isPro ? user.trustScore : user.clientScore} size={100} label={isPro ? 'Trust' : 'Cliente'} />
        </div>
        <p className="mt-3 max-w-[240px] text-[11px] text-fog-500">
          Empiezas con un puntaje base. Crece con cada {isPro ? 'trabajo verificado y reseña' : 'contratación y reseña de los profesionales'}.
        </p>
        <PrimaryButton className="mt-10 w-full max-w-xs" onClick={() => onComplete(user)}>
          Entrar a TrustPro
        </PrimaryButton>
      </div>
    );
  }

  // ====== stage === 'form' ======
  const next = () => {
    if (step + 1 >= totalSteps) setStage('verify');
    else setStep(s => s + 1);
  };
  const back = () => {
    if (step === 0) { setStage('role'); return; }
    setStep(s => s - 1);
  };

  return (
    <div className="flex min-h-screen flex-col px-6 pb-10 pt-8">
      <div className="mb-6 flex items-center gap-4">
        <button onClick={back} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink-700 text-fog-400">
          <ChevronLeft size={20} />
        </button>
        <div className="flex-1"><Progress step={step + 1} total={totalSteps} /></div>
        <span className="text-xs font-bold text-fog-500">{step + 1}/{totalSteps}</span>
      </div>

      <div key={step} className="anim-rise flex-1">
        {step === 0 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-black text-white">Cuéntanos quién eres</h1>
              <p className="mt-1 text-sm text-fog-400">Esta información aparecerá en tu perfil público.</p>
            </div>
            <Field label="Nombre completo">
              <input className={inputClass} value={form.name} onChange={e => set('name', e.target.value)}
                placeholder={isPro ? 'Ej: Andrés Mejía' : 'Ej: Carlos Gómez'} autoFocus />
            </Field>
            <Field label="Ciudad">
              <div className="flex flex-wrap gap-2">
                {CIUDADES.map(c => (
                  <Chip key={c} selected={form.city === c} onClick={() => set('city', c)}>
                    <span className="flex items-center gap-1"><MapPin size={12} /> {c}</span>
                  </Chip>
                ))}
              </div>
            </Field>
            <Field label="Elige tu avatar">
              <div className="grid grid-cols-4 gap-3">
                {avatars.map(a => (
                  <button key={a} type="button" onClick={() => set('avatar', a)}
                    className={`flex aspect-square items-center justify-center rounded-2xl border-2 text-3xl transition active:scale-90 ${
                      form.avatar === a ? 'border-mint-500 bg-mint-500/15' : 'border-ink-700 bg-ink-850'}`}>
                    {a}
                  </button>
                ))}
              </div>
            </Field>
          </div>
        )}

        {step === 1 && isPro && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-black text-white">Tu oficio</h1>
              <p className="mt-1 text-sm text-fog-400">Los clientes te encontrarán por tu especialidad.</p>
            </div>
            <Field label="¿A qué te dedicas?">
              <div className="flex flex-wrap gap-2">
                {OFICIOS.map(o => (
                  <Chip key={o.id} selected={form.oficio === o.id} onClick={() => set('oficio', o.id)}>
                    {o.emoji} {o.label}
                  </Chip>
                ))}
              </div>
            </Field>
            <Field label="Años de experiencia">
              <input type="number" min="0" max="60" className={inputClass} value={form.years}
                onChange={e => set('years', e.target.value)} placeholder="Ej: 8" />
            </Field>
            <Field label="Preséntate en pocas palabras" hint="Mínimo 10 caracteres. Esto es lo primero que leen los clientes.">
              <textarea className={`${inputClass} h-24 resize-none`} value={form.bio}
                onChange={e => set('bio', e.target.value)}
                placeholder="Ej: Remodelaciones integrales con acabados de lujo. Cada trabajo, una historia verificada." />
            </Field>
          </div>
        )}

        {step === 1 && !isPro && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-black text-white">¿Qué servicios te interesan?</h1>
              <p className="mt-1 text-sm text-fog-400">Personalizaremos tu feed con profesionales de estas áreas. Opcional.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {OFICIOS.map(o => (
                <Chip key={o.id} selected={form.interests.includes(o.id)}
                  onClick={() => set('interests', form.interests.includes(o.id)
                    ? form.interests.filter(i => i !== o.id)
                    : [...form.interests, o.id])}>
                  {o.emoji} {o.label}
                </Chip>
              ))}
            </div>
            <Field label="Sobre ti (opcional)">
              <textarea className={`${inputClass} h-24 resize-none`} value={form.bio}
                onChange={e => set('bio', e.target.value)}
                placeholder="Ej: Remodelando mi apartamento paso a paso. Valoro la puntualidad." />
            </Field>
          </div>
        )}

        {step === 2 && isPro && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-black text-white">Certificaciones</h1>
              <p className="mt-1 text-sm text-fog-400">Suma credibilidad a tu perfil. Puedes agregarlas después.</p>
            </div>
            <Field label="Certificados y cursos" hint="Separa con comas. Ej: SENA Construcción, Trabajo en Alturas">
              <textarea className={`${inputClass} h-24 resize-none`} value={form.certs}
                onChange={e => set('certs', e.target.value)}
                placeholder="SENA Construcción, Trabajo en Alturas, SISO" />
            </Field>
            <div className="flex gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
              <Lock size={18} className="mt-0.5 shrink-0 text-amber-400" />
              <p className="text-xs leading-relaxed text-fog-300">
                <strong className="text-white">Siguiente paso: verificación de identidad.</strong> Validaremos
                tu cédula y una selfie biométrica. Sin esto tu perfil no puede recibir trabajos — así protegemos a todos.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="pt-8">
        <PrimaryButton className="w-full" disabled={!stepValid()} onClick={next}>
          {step + 1 >= totalSteps ? 'Verificar mi identidad' : 'Continuar'}
        </PrimaryButton>
      </div>
    </div>
  );
}
