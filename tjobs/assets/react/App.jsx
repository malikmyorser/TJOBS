import React, { useState, useEffect } from 'react';

// Экраны
import AuthScreen from './screens/AuthScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import EmployerDashboard from './screens/EmployerDashboard';
import WorkerDashboard from './screens/WorkerDashboard';

/**
 * TJOBS - Главный компонент приложения
 * Адаптивный: на всех устройствах полноэкранное приложение
 */
export default function App() {
  const [screen, setScreen] = useState('auth');
  const [user, setUser] = useState(null);

  // Dev Mode события
  useEffect(() => {
    const handleDevSwitch = (e) => {
      if (e.detail && e.detail.screen) {
        setScreen(e.detail.screen);
      }
    };
    
    window.addEventListener('tjobs:devSwitch', handleDevSwitch);
    return () => window.removeEventListener('tjobs:devSwitch', handleDevSwitch);
  }, []);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setScreen('onboarding');
  };

  const handleOnboardingComplete = (role) => {
    setUser({ ...user, role });
    setScreen(role === 'employer' ? 'employer' : 'worker');
  };

  const handleLogout = () => {
    setUser(null);
    setScreen('auth');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'auth':
        return <AuthScreen onSuccess={handleAuthSuccess} />;
      case 'onboarding':
        return <OnboardingScreen onComplete={handleOnboardingComplete} />;
      case 'employer':
        return <EmployerDashboard user={user} onLogout={handleLogout} />;
      case 'worker':
        return <WorkerDashboard user={user} onLogout={handleLogout} />;
      default:
        return <AuthScreen onSuccess={handleAuthSuccess} />;
    }
  };

  return (
    <div className="min-h-screen bg-tj-bg text-white font-sans">
      {renderScreen()}
      
      {/* Dev Mode панель */}
      <DevModeToggle screen={screen} setScreen={setScreen} />
    </div>
  );
}

// Dev Mode компонент
function DevModeToggle({ screen, setScreen }) {
  const [isOpen, setIsOpen] = useState(false);
  
  const screens = [
    { id: 'auth', name: 'Авторизация', color: 'bg-blue-500' },
    { id: 'onboarding', name: 'Онбординг', color: 'bg-purple-500' },
    { id: 'worker', name: 'Работник', color: 'bg-green-500' },
    { id: 'employer', name: 'Работодатель', color: 'bg-orange-500' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="absolute bottom-14 right-0 bg-tj-card border border-white/10 rounded-2xl shadow-2xl p-2 space-y-1 min-w-[180px] animate-in">
          <p className="px-3 py-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">Dev Mode</p>
          {screens.map(s => (
            <button
              key={s.id}
              onClick={() => { setScreen(s.id); setIsOpen(false); }}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                screen === s.id ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${s.color}`}></span>
              <span className="text-sm font-medium">{s.name}</span>
            </button>
          ))}
        </div>
      )}
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all ${
          isOpen ? 'bg-red-500 rotate-45' : 'bg-orange-500 hover:bg-orange-600'
        }`}
      >
        <span className="text-white text-2xl font-bold">+</span>
      </button>
    </div>
  );
}

