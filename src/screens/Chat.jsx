import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, BadgeCheck, Lock, Send, Paperclip } from 'lucide-react';

// Chat protegido: la IA bloquea intentos de compartir contacto directo
export default function Chat({ peer, onBack }) {
  const [messages, setMessages] = useState([
    { from: 'peer', text: `Hola! Gracias por contactarme por TrustPro. Cuéntame sobre tu proyecto ${peer.avatar}`, time: '10:32' },
  ]);
  const [draft, setDraft] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    const hasContactInfo = /(\d{7,})|whats?app|wpp|ll[aá]mame|celular|@gmail|@hotmail|correo/i.test(text);
    if (hasContactInfo) {
      setMessages(m => [...m,
        { from: 'me', text, time: 'ahora', blocked: true },
        { from: 'system', text: '🛡️ Mensaje bloqueado: detectamos información de contacto directo. Por tu seguridad y la garantía del trabajo, toda la comunicación y pagos deben ocurrir dentro de TrustPro.', time: 'ahora' },
      ]);
    } else {
      setMessages(m => [...m, { from: 'me', text, time: 'ahora' }]);
    }
    setDraft('');
  };

  return (
    <div className="anim-fade fixed inset-0 z-40 mx-auto flex h-full max-w-md flex-col bg-ink-950">
      <div className="flex items-center gap-3 border-b border-ink-800 bg-ink-900 px-4 py-3.5">
        <button onClick={onBack} aria-label="Volver" className="rounded-full p-1 text-fog-400 transition hover:text-white">
          <ChevronLeft size={22} />
        </button>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-800 text-2xl">{peer.avatar}</div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-sm font-bold text-white">{peer.name}</p>
            <BadgeCheck size={13} className="shrink-0 text-mint-400" />
          </div>
          <p className="text-[10px] text-mint-400">● En línea · Trust {peer.trustScore ?? peer.clientScore}</p>
        </div>
        <div className="flex gap-1 text-fog-400">
          <button className="p-2 transition hover:text-mint-400" title="Videollamada para cotización">📹</button>
          <button className="p-2 text-red-400" title="Botón de emergencia">🆘</button>
        </div>
      </div>

      <div className="flex items-center gap-2 border-b border-amber-500/20 bg-amber-500/10 px-4 py-2">
        <Lock size={13} className="shrink-0 text-amber-400" />
        <p className="text-[10px] leading-relaxed text-amber-200">
          Chat protegido. La IA bloquea intentos de compartir teléfonos o salir de la plataforma. Prueba escribir un número 😉
        </p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'me' ? 'justify-end' : msg.from === 'system' ? 'justify-center' : 'justify-start'}`}>
            {msg.from === 'system' ? (
              <div className="anim-rise max-w-[90%] rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3">
                <p className="text-xs leading-relaxed text-red-300">{msg.text}</p>
              </div>
            ) : (
              <div className={`anim-rise max-w-[75%] rounded-2xl px-4 py-2.5 ${msg.from === 'me'
                ? msg.blocked
                  ? 'bg-ink-700 text-fog-500 line-through'
                  : 'rounded-br-md bg-mint-500 text-ink-950'
                : 'rounded-bl-md bg-ink-800 text-white'}`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p className={`mt-1 text-[9px] ${msg.from === 'me' ? 'opacity-60' : 'text-fog-500'}`}>{msg.time}</p>
              </div>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="flex items-center gap-2 border-t border-ink-800 bg-ink-900 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <button className="p-2 text-fog-400"><Paperclip size={18} /></button>
        <input value={draft} onChange={e => setDraft(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Escribe un mensaje…"
          className="flex-1 rounded-full border border-ink-700 bg-ink-850 px-4 py-2.5 text-sm text-white placeholder-fog-500 outline-none transition focus:border-mint-500" />
        <button onClick={send} className="rounded-full bg-mint-500 p-2.5 text-ink-950 transition hover:bg-mint-400 active:scale-90">
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
