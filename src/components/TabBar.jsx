// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Home, MessageCircle, User, Sparkles, Bell } from 'lucide-react';

import { getNotificationCount } from '@/components/SharedData.jsx';
const tabs = [{
  id: 'home',
  label: '表白墙',
  icon: Home
}, {
  id: 'chat',
  label: '私聊',
  icon: MessageCircle
}, {
  id: 'discover',
  label: '发现',
  icon: Sparkles
}, {
  id: 'profile',
  label: '我的',
  icon: User
}];
export function TabBar({
  activeTab,
  onTabChange
}) {
  const [notifCount, setNotifCount] = React.useState(0);
  React.useEffect(() => {
    setNotifCount(getNotificationCount());
  }, [activeTab]);
  return <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="bg-white/80 backdrop-blur-xl border-t border-sakura-100 px-2 pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center justify-around max-w-lg mx-auto">
          {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return <button key={tab.id} onClick={() => onTabChange(tab.id)} className={`relative flex flex-col items-center py-2 px-4 transition-all duration-300 ${isActive ? 'text-sakura-500 scale-105' : 'text-lavender-400 hover:text-sakura-300'}`}>
                <div className={`relative ${isActive ? 'animate-float' : ''}`}>
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 1.5} fill={isActive ? 'currentColor' : 'none'} />
                  {isActive && <div className="absolute -inset-2 bg-sakura-300/20 rounded-full blur-md -z-10" />}
                </div>
                <span className={`text-xs mt-1 font-wenkai ${isActive ? 'font-bold' : 'font-normal'}`}>
                  {tab.label}
                </span>
                {tab.id === 'profile' && notifCount > 0 && !isActive && <div className="absolute top-1 right-2 w-2 h-2 bg-sakura-400 rounded-full" />}
              </button>;
        })}
        </div>
      </div>
    </div>;
}