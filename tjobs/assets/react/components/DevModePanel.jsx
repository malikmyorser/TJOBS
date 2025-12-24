import React, { useState } from 'react';
import { 
  Settings, 
  User, 
  Building2, 
  LogIn, 
  Layers,
  X,
  ChevronUp 
} from 'lucide-react';

/**
 * Dev Mode Panel - Плавающая панель для разработчиков
 * Позволяет быстро переключаться между экранами без авторизации
 */
export default function DevModePanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(true);

  const screens = [
    { id: 'auth', label: 'Авторизация', icon: LogIn, color: 'bg-purple-600' },
    { id: 'onboarding', label: 'Онбординг', icon: Layers, color: 'bg-yellow-600' },
    { id: 'employer', label: 'Работодатель', icon: Building2, color: 'bg-blue-600' },
    { id: 'worker', label: 'Работник', icon: User, color: 'bg-green-600' },
  ];

  const switchTo = (screenId) => {
    // Отправляем кастомное событие для переключения экрана
    window.dispatchEvent(new CustomEvent('tjobs:devSwitch', { 
      detail: { screen: screenId } 
    }));
    setIsOpen(false);
  };

  if (isMinimized) {
    return (
      <button
        onClick={() => setIsMinimized(false)}
        className="fixed bottom-24 right-4 z-[100] w-12 h-12 bg-orange-600 hover:bg-orange-500 rounded-full shadow-xl shadow-orange-600/30 flex items-center justify-center transition-all active:scale-95"
        title="Dev Mode"
      >
        <Settings size={20} className="text-white animate-spin" style={{ animationDuration: '3s' }} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-24 right-4 z-[100]">
      {/* Панель экранов */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-tj-card border border-tj-border rounded-tj-lg p-4 shadow-2xl w-56 animate-in">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">
              🔧 Dev Mode
            </span>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-white"
            >
              <X size={14} />
            </button>
          </div>
          
          <div className="space-y-2">
            {screens.map((screen) => {
              const Icon = screen.icon;
              return (
                <button
                  key={screen.id}
                  onClick={() => switchTo(screen.id)}
                  className="w-full flex items-center space-x-3 p-3 rounded-xl bg-tj-bg hover:bg-tj-input transition-all group"
                >
                  <div className={`w-8 h-8 ${screen.color} rounded-lg flex items-center justify-center`}>
                    <Icon size={16} className="text-white" />
                  </div>
                  <span className="text-sm font-bold text-gray-400 group-hover:text-white">
                    {screen.label}
                  </span>
                </button>
              );
            })}
          </div>
          
          <div className="mt-4 pt-4 border-t border-tj-border">
            <p className="text-[9px] text-gray-600 text-center uppercase tracking-wider">
              Только для разработки
            </p>
          </div>
        </div>
      )}

      {/* Основная кнопка */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setIsMinimized(true)}
          className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-all"
        >
          <ChevronUp size={16} className="text-gray-400" />
        </button>
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-12 h-12 rounded-full shadow-xl flex items-center justify-center transition-all active:scale-95 ${
            isOpen ? 'bg-orange-500 shadow-orange-500/30' : 'bg-orange-600 shadow-orange-600/30 hover:bg-orange-500'
          }`}
        >
          <Settings size={20} className="text-white" />
        </button>
      </div>
    </div>
  );
}

