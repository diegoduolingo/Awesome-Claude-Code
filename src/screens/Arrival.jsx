import React, { useState } from 'react';
import { Navigation, Camera, MapPin, CheckCircle, AlertTriangle } from 'lucide-react';
import { ScreenHeader } from '../ui.jsx';

// Verificación de llegada: sistema anti-sustitución con biometría + GPS
export default function Arrival() {
  const [step, setStep] = useState(0); // 0=idle, 1=selfie, 2=gps, 3=confirmado, 4=alerta

  return (
    <div className="anim-fade pb-24">
      <ScreenHeader>
        <h1 className="text-xl font-black text-white">Verificación de Llegada</h1>
        <p className="text-xs text-fog-400">Sistema anti-sustitución con biometría</p>
      </ScreenHeader>

      <div className="p-5">
        <div className="mb-5 rounded-2xl border border-ink-800 bg-ink-900/60 p-5">
          <p className="mb-1 text-xs uppercase tracking-wide text-fog-500">Trabajo de hoy</p>
          <h2 className="font-bold text-white">🍳 Remodelación de cocina — Chicó Norte</h2>
          <p className="mt-1 text-xs text-fog-400">Cliente: Carlos Gómez · 8:00 AM</p>
        </div>

        {step === 0 && (
          <div className="anim-rise py-8 text-center">
            <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-full border-2 border-mint-500/30 bg-mint-500/10">
              <Navigation size={48} className="text-mint-400" />
            </div>
            <p className="mb-6 px-4 text-sm leading-relaxed text-fog-300">
              Al llegar al sitio del trabajo, confirma tu identidad para que el cliente
              sepa que <strong className="text-white">tú</strong> eres quien llegó.
            </p>
            <button onClick={() => setStep(1)}
              className="rounded-2xl bg-mint-500 px-12 py-4 text-lg font-black text-ink-950 shadow-lg shadow-mint-500/20 transition hover:bg-mint-400 active:scale-95">
              📍 He llegado
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="anim-rise py-8 text-center">
            <div className="mx-auto mb-6 flex h-48 w-48 animate-pulse flex-col items-center justify-center rounded-3xl border-4 border-dashed border-mint-500/50 bg-ink-850">
              <Camera size={40} className="mb-2 text-mint-400" />
              <p className="text-xs text-fog-400">Cámara frontal activa</p>
              <p className="mt-2 text-4xl">🤳</p>
            </div>
            <p className="mb-2 text-sm text-fog-300">Paso 1 de 2: <strong className="text-white">Selfie en tiempo real</strong></p>
            <p className="mb-6 text-xs text-fog-500">La IA comparará tu rostro con tu identidad registrada</p>
            <button onClick={() => setStep(2)}
              className="rounded-xl bg-white px-10 py-3 font-black text-ink-950 transition active:scale-95">
              📸 Tomar selfie
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="anim-rise py-8 text-center">
            <div className="relative mx-auto mb-6 h-32 w-32">
              <div className="anim-pulse-ring absolute inset-0 rounded-full border-4 border-mint-500/30" />
              <div className="flex h-32 w-32 items-center justify-center rounded-full border-2 border-mint-500 bg-mint-500/10">
                <MapPin size={48} className="text-mint-400" />
              </div>
            </div>
            <p className="mb-1 text-sm text-fog-300">Paso 2 de 2: <strong className="text-white">Verificando ubicación GPS…</strong></p>
            <div className="mb-6 mt-4 space-y-2 rounded-xl border border-ink-800 bg-ink-900/60 p-4 text-left text-xs">
              <div className="flex justify-between"><span className="text-fog-400">🤳 Comparación facial</span><span className="font-bold text-mint-400">98.7% match ✓</span></div>
              <div className="flex justify-between"><span className="text-fog-400">📍 GPS</span><span className="font-bold text-mint-400">A 8 m del sitio ✓</span></div>
              <div className="flex justify-between"><span className="text-fog-400">🕐 Hora</span><span className="font-bold text-mint-400">7:54 AM ✓</span></div>
            </div>
            <div className="flex justify-center gap-3">
              <button onClick={() => setStep(3)}
                className="rounded-xl bg-mint-500 px-8 py-3 font-black text-ink-950 transition active:scale-95">Simular: Coincide ✓</button>
              <button onClick={() => setStep(4)}
                className="rounded-xl border border-red-500/50 bg-red-500/20 px-6 py-3 text-sm font-bold text-red-400 transition active:scale-95">Simular: NO coincide</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="anim-rise py-8 text-center">
            <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-mint-500 shadow-2xl shadow-mint-500/40">
              <CheckCircle size={64} className="text-ink-950" />
            </div>
            <h2 className="mb-2 text-2xl font-black text-white">Profesional Confirmado</h2>
            <p className="mb-6 px-6 text-sm leading-relaxed text-fog-400">
              Carlos Gómez recibió la notificación: <em>"El profesional verificado ha llegado a tu domicilio"</em>
            </p>
            <div className="mb-6 rounded-xl border border-mint-500/30 bg-mint-500/10 p-4 text-xs text-mint-200">
              +1 llegada verificada → Tu Trust Score se fortalece 📈
            </div>
            <button onClick={() => setStep(0)} className="text-sm text-fog-400 underline">Reiniciar demo</button>
          </div>
        )}

        {step === 4 && (
          <div className="anim-rise py-8 text-center">
            <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-full border-2 border-red-500 bg-red-500/20">
              <AlertTriangle size={56} className="text-red-400" />
            </div>
            <h2 className="mb-2 text-2xl font-black text-red-400">⚠️ Alerta de Sustitución</h2>
            <p className="mb-4 px-4 text-sm leading-relaxed text-fog-300">
              La persona que llegó <strong className="text-white">no coincide</strong> con el profesional que aceptó el trabajo.
            </p>
            <div className="mb-6 rounded-xl border border-ink-800 bg-ink-900/60 p-4 text-left text-xs">
              <p className="mb-3 text-fog-400">El cliente Carlos Gómez recibió una alerta y puede:</p>
              <div className="space-y-2">
                <button className="w-full rounded-lg border border-mint-500/30 bg-mint-500/10 py-2.5 font-bold text-mint-400">✓ Aprobar (es un ayudante autorizado)</button>
                <button className="w-full rounded-lg border border-red-500/30 bg-red-500/10 py-2.5 font-bold text-red-400">✗ Rechazar el ingreso</button>
                <button className="w-full rounded-lg border border-ink-600 bg-ink-700/50 py-2.5 font-bold text-fog-300">? Solicitar explicación</button>
              </div>
            </div>
            <button onClick={() => setStep(0)} className="text-sm text-fog-400 underline">Reiniciar demo</button>
          </div>
        )}
      </div>
    </div>
  );
}
