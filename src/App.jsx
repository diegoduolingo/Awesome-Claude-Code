import React, { useEffect, useState } from 'react';
import { Home, Search as SearchIcon, ClipboardList, MessageCircle, User, Navigation, LogOut } from 'lucide-react';
import { PROS, CLIENTES, SOLICITUDES } from './data.js';
import Onboarding from './screens/Onboarding.jsx';
import Feed from './screens/Feed.jsx';
import Search from './screens/Search.jsx';
import ProProfile from './screens/ProProfile.jsx';
import ClientProfile from './screens/ClientProfile.jsx';
import PostDetail from './screens/PostDetail.jsx';
import Jobs from './screens/Jobs.jsx';
import Chat from './screens/Chat.jsx';
import Arrival from './screens/Arrival.jsx';

const STORAGE_KEY = 'trustpro_user';

const loadUser = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null; }
  catch { return null; }
};

export default function App() {
  const [user, setUser] = useState(loadUser);
  const [stack, setStack] = useState([{ name: 'feed' }]); // pila de navegación
  const [likes, setLikes] = useState({});
  const [saves, setSaves] = useState({});
  const [following, setFollowing] = useState({});
  const [jobs, setJobs] = useState(SOLICITUDES);

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }, [user]);

  if (!user) {
    return (
      <div className="mx-auto min-h-screen max-w-md bg-ink-950">
        <Onboarding onComplete={setUser} />
      </div>
    );
  }

  const current = stack[stack.length - 1];
  const isPro = user.role === 'pro';

  const go = (name, params = {}) => setStack(s => [...s, { name, ...params }]);
  const goTab = (name) => setStack([{ name }]);
  const back = () => setStack(s => (s.length > 1 ? s.slice(0, -1) : s));

  const openPro = (proId) => {
    if (isPro && proId === user.id) go('me');
    else go('pro', { proId });
  };
  const openClient = (clientId) => {
    if (!isPro && clientId === user.id) go('me');
    else go('client', { clientId });
  };
  const openChatWith = (peer) => go('chat', { peer });

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
    setStack([{ name: 'feed' }]);
  };

  // Pestañas según el rol
  const tabs = isPro
    ? [
        { id: 'feed', icon: Home, label: 'Inicio' },
        { id: 'jobs', icon: ClipboardList, label: 'Solicitudes' },
        { id: 'arrival', icon: Navigation, label: 'Llegada' },
        { id: 'chatTab', icon: MessageCircle, label: 'Chat' },
        { id: 'me', icon: User, label: 'Perfil' },
      ]
    : [
        { id: 'feed', icon: Home, label: 'Inicio' },
        { id: 'search', icon: SearchIcon, label: 'Buscar' },
        { id: 'jobs', icon: ClipboardList, label: 'Solicitudes' },
        { id: 'chatTab', icon: MessageCircle, label: 'Chat' },
        { id: 'me', icon: User, label: 'Perfil' },
      ];

  const activeTab = ['feed', 'search', 'jobs', 'arrival', 'me'].includes(current.name) ? current.name : null;

  const renderScreen = () => {
    switch (current.name) {
      case 'feed':
        return <Feed likes={likes} saves={saves}
          toggleLike={id => setLikes(l => ({ ...l, [id]: !l[id] }))}
          toggleSave={id => setSaves(s => ({ ...s, [id]: !s[id] }))}
          onOpenPro={openPro} onOpenPost={post => go('post', { post })} />;

      case 'search':
        return <Search onOpenPro={openPro} />;

      case 'jobs':
        return <Jobs user={user} jobs={jobs}
          onAddJob={job => setJobs(j => [job, ...j])}
          onOpenClient={openClient} />;

      case 'arrival':
        return <Arrival />;

      case 'me':
        return (
          <div>
            {isPro
              ? <ProProfile pro={user} isOwn onBack={null} onOpenPost={post => go('post', { post })} />
              : <ClientProfile client={user} isOwn onBack={null} onOpenPro={openPro} />}
            <div className="-mt-16 px-5 pb-28">
              <button onClick={logout}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/5 py-3 text-xs font-bold text-red-400/80 transition hover:bg-red-500/10">
                <LogOut size={13} /> Cerrar sesión (demo: vuelve al registro)
              </button>
            </div>
          </div>
        );

      case 'pro': {
        const pro = PROS[current.proId];
        if (!pro) return null;
        return <ProProfile pro={pro} isOwn={false}
          following={!!following[pro.id]}
          onToggleFollow={() => setFollowing(f => ({ ...f, [pro.id]: !f[pro.id] }))}
          onBack={back} onChat={() => openChatWith(pro)}
          onOpenPost={post => go('post', { post })} />;
      }

      case 'client': {
        const client = CLIENTES[current.clientId];
        if (!client) return null;
        return <ClientProfile client={client} isOwn={false} onBack={back} onOpenPro={openPro} />;
      }

      case 'post':
        return <PostDetail post={current.post} onBack={back} onOpenClient={openClient} />;

      case 'chat':
        return <Chat peer={current.peer} onBack={back} />;

      case 'chatTab': {
        // Bandeja simple: por defecto abre chat con el contacto de demostración
        const peer = isPro ? CLIENTES.c1 : PROS.p1;
        return <Chat peer={peer} onBack={() => goTab('feed')} />;
      }

      default:
        return null;
    }
  };

  const hideNav = current.name === 'chat' || current.name === 'chatTab';

  return (
    <div className="relative mx-auto min-h-screen max-w-md bg-ink-950 shadow-2xl">
      {renderScreen()}

      {!hideNav && (
        <nav className="fixed bottom-0 left-1/2 z-40 flex w-full max-w-md -translate-x-1/2 justify-around border-t border-ink-800 bg-ink-950/95 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => goTab(tab.id)}
              className={`flex flex-col items-center gap-1 px-3 transition active:scale-90 ${
                activeTab === tab.id ? 'text-mint-400' : 'text-fog-500'}`}>
              <tab.icon size={22} strokeWidth={activeTab === tab.id ? 2.4 : 2} />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
