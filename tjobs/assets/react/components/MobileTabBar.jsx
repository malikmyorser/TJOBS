import React from 'react';

/**
 * MobileTabBar - Нижняя навигация для мобильных устройств
 * Показывается только на мобильных (flex md:hidden)
 */
export default function MobileTabBar({ 
  activeTab, 
  onTabChange, 
  navItems,
  badgeCounts = {}
}) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      {/* Градиентный фон для эффекта размытия */}
      <div className="absolute inset-0 bg-gradient-to-t from-tj-bg via-tj-bg/95 to-transparent -top-4"></div>
      
      <nav className="relative bg-tj-bg-secondary/90 backdrop-blur-xl border-t border-white/5 px-2 pt-2 pb-safe">
        <div className="flex justify-around items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const badgeCount = badgeCounts[item.id] || 0;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`relative flex flex-col items-center py-2 px-3 transition-all ${
                  isActive ? 'text-tj-accent' : 'text-gray-500'
                }`}
              >
                {/* Индикатор активности сверху */}
                {isActive && (
                  <div className="absolute -top-0.5 w-8 h-1 bg-gradient-to-r from-tj-accent to-blue-400 rounded-full"></div>
                )}
                
                <div className={`relative p-2 rounded-xl transition-all ${isActive ? 'bg-tj-accent/10' : ''}`}>
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} />
                  
                  {/* Badge */}
                  {badgeCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border border-tj-bg">
                      {badgeCount > 9 ? '9+' : badgeCount}
                    </span>
                  )}
                </div>
                
                <span className={`text-[9px] font-bold uppercase tracking-wide mt-1 ${
                  isActive ? 'text-tj-accent' : 'text-gray-500'
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

