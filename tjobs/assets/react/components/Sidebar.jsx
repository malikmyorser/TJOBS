import React from 'react';
import { LogOut, Settings, ChevronRight } from 'lucide-react';

/**
 * Sidebar - Боковая навигация для десктопа
 * Скрывается на мобильных устройствах (md:flex)
 */
export default function Sidebar({ 
  activeTab, 
  onTabChange, 
  navItems, 
  user, 
  userRole,
  onLogout,
  badgeCounts = {}
}) {
  return (
    <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 bg-tj-bg-secondary border-r border-white/5 flex-col z-40">
      {/* Логотип */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-tj-accent to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-xl font-black italic text-white">TJ</span>
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">TJOBS</h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Таджикистан</p>
          </div>
        </div>
      </div>
      
      {/* Профиль пользователя */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center space-x-3 p-3 bg-white/[0.02] rounded-2xl">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold ${
            userRole === 'employer' 
              ? 'bg-gradient-to-br from-tj-accent to-indigo-600' 
              : 'bg-gradient-to-br from-green-500 to-emerald-600'
          }`}>
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">{user?.name || 'Пользователь'}</p>
            <p className={`text-[10px] font-bold uppercase tracking-wide ${
              userRole === 'employer' ? 'text-tj-accent' : 'text-green-400'
            }`}>
              {userRole === 'employer' ? 'Работодатель' : 'Работник'}
            </p>
          </div>
        </div>
      </div>

      {/* Навигация */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto custom-scrollbar">
        <p className="px-3 py-2 text-[10px] font-black text-gray-600 uppercase tracking-widest">Меню</p>
        
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badgeCount = badgeCounts[item.id] || 0;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`group w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                isActive 
                  ? 'bg-tj-accent/10 text-tj-accent' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className={`relative p-2 rounded-lg transition-all ${
                isActive ? 'bg-tj-accent/20' : 'group-hover:bg-white/5'
              }`}>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                {badgeCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {badgeCount}
                  </span>
                )}
              </div>
              <span className={`flex-1 text-sm font-medium text-left ${isActive ? 'font-bold' : ''}`}>
                {item.label}
              </span>
              {isActive && <ChevronRight size={16} className="text-tj-accent" />}
            </button>
          );
        })}
      </nav>

      {/* Нижняя часть */}
      <div className="p-4 border-t border-white/5 space-y-2">
        <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-white/5 hover:text-white transition-all">
          <Settings size={18} />
          <span className="text-sm font-medium">Настройки</span>
        </button>
        
        <button 
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400/70 hover:bg-red-500/10 hover:text-red-400 transition-all"
        >
          <LogOut size={18} />
          <span className="text-sm font-medium">Выйти</span>
        </button>
      </div>
    </aside>
  );
}

