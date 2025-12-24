import React, { useState } from 'react';
import { 
  Plus, 
  Briefcase, 
  MessageSquare, 
  User, 
  MapPin,
  Eye,
  Users,
  Shield,
  MoreHorizontal,
  Bell,
  LogOut,
  Sparkles,
  ChevronRight,
  Building2,
  DollarSign,
  Edit3,
  Trash2
} from 'lucide-react';
import Layout from '../components/Layout';

/**
 * EmployerDashboard - Личный кабинет работодателя
 * Адаптивный дизайн: Desktop с Sidebar, Mobile с TabBar
 */
export default function EmployerDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('vacancies');

  // Демо-данные вакансий
  const [vacancies] = useState([
    { 
      id: 1, 
      title: "Senior Frontend разработчик", 
      salary: "15,000 TJS", 
      salaryType: "fixed",
      location: "Душанбе", 
      status: "published",
      views: 120,
      applicants: 5,
      prepayment: true
    },
    { 
      id: 2, 
      title: "UX/UI дизайнер", 
      salary: "Договорная", 
      salaryType: "negotiable",
      location: "Удаленно", 
      status: "draft",
      views: 0,
      applicants: 0,
      prepayment: false
    },
    { 
      id: 3, 
      title: "Backend Node.js разработчик", 
      salary: "18,000 TJS", 
      salaryType: "fixed",
      location: "Душанбе", 
      status: "published",
      views: 89,
      applicants: 3,
      prepayment: true
    }
  ]);

  const navItems = [
    { id: 'vacancies', label: 'Вакансии', icon: Briefcase },
    { id: 'chats', label: 'Чаты', icon: MessageSquare },
    { id: 'profile', label: 'Профиль', icon: User },
  ];

  // Рендер контента вкладки
  const renderContent = () => {
    switch (activeTab) {
      case 'vacancies':
        return (
          <div className="animate-in">
            {/* Хедер */}
            <div className="sticky top-0 z-20 p-4 md:p-6 border-b border-white/5 bg-tj-bg/80 backdrop-blur-xl">
              <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div>
                  <h1 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Мои вакансии</h1>
                  <p className="text-gray-500 text-xs mt-1 hidden md:block">Управляйте вакансиями и отслеживайте отклики</p>
                </div>
                <button className="relative p-2.5 bg-white/5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                  <Bell size={18} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-tj-accent rounded-full"></span>
                </button>
              </div>
            </div>

            {/* Кнопка создания */}
            <div className="p-4 md:p-6 max-w-6xl mx-auto">
              <button className="group relative w-full md:w-auto overflow-hidden rounded-2xl transition-all active:scale-[0.98]">
                <div className="absolute inset-0 bg-gradient-to-r from-tj-accent via-blue-500 to-indigo-600"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-tj-accent via-blue-500 to-indigo-600 blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                <div className="relative flex items-center justify-center space-x-3 py-4 px-8">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                    <Plus size={18} strokeWidth={3} className="text-white" />
                  </div>
                  <span className="font-bold text-white uppercase tracking-wide text-sm">Новая вакансия</span>
                  <Sparkles size={16} className="text-white/60" />
                </div>
              </button>
            </div>

            {/* Список вакансий - Grid на десктопе */}
            <div className="px-4 md:px-6 pb-6 max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {vacancies.map(vacancy => (
                  <div 
                    key={vacancy.id} 
                    className="group relative bg-gradient-to-br from-tj-card to-tj-card/50 border border-white/5 rounded-3xl p-5 hover:border-white/10 transition-all"
                  >
                    {vacancy.status === 'published' && (
                      <div className="absolute -inset-px bg-gradient-to-r from-tj-accent/20 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    )}
                    
                    <div className="relative">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          <div className={`relative w-12 h-12 rounded-2xl flex items-center justify-center ${
                            vacancy.status === 'published' 
                              ? 'bg-gradient-to-br from-tj-accent/20 to-blue-600/10 text-tj-accent' 
                              : 'bg-gray-800/50 text-gray-500'
                          }`}>
                            <Briefcase size={20} />
                            {vacancy.status === 'published' && (
                              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-tj-card"></span>
                            )}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-bold text-white text-sm truncate">{vacancy.title}</h3>
                              {vacancy.prepayment && (
                                <Shield size={12} className="text-tj-accent flex-shrink-0" />
                              )}
                            </div>
                            <div className="flex items-center space-x-2 mt-1">
                              <span className="flex items-center text-xs text-gray-400">
                                <MapPin size={10} className="mr-1" />
                                {vacancy.location}
                              </span>
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                                vacancy.status === 'published' 
                                  ? 'bg-green-500/10 text-green-400' 
                                  : 'bg-gray-800/80 text-gray-500'
                              }`}>
                                {vacancy.status === 'published' ? 'Активно' : 'Черновик'}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <button className="p-2 text-gray-600 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                          <MoreHorizontal size={18} />
                        </button>
                      </div>
                      
                      {/* Зарплата */}
                      <div className="flex items-center space-x-2 mb-4 px-3 py-2 bg-white/5 rounded-xl">
                        <DollarSign size={14} className="text-green-400" />
                        <span className="text-white font-black">{vacancy.salary}</span>
                      </div>
                      
                      {/* Статистика */}
                      <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                        <div className="flex items-center space-x-2 px-3 py-2 bg-white/5 rounded-xl flex-1">
                          <Eye size={14} className="text-gray-500" />
                          <div>
                            <p className="text-white font-bold text-sm leading-none">{vacancy.views}</p>
                            <p className="text-[8px] text-gray-500 uppercase">просм.</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 px-3 py-2 bg-tj-accent/10 rounded-xl border border-tj-accent/20 flex-1">
                          <Users size={14} className="text-tj-accent" />
                          <div>
                            <p className="text-tj-accent font-bold text-sm leading-none">{vacancy.applicants}</p>
                            <p className="text-[8px] text-tj-accent/60 uppercase">отклик</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'chats':
        return (
          <div className="animate-in">
            <div className="p-4 md:p-6 border-b border-white/5 bg-tj-bg/80 backdrop-blur-xl">
              <h1 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Сообщения</h1>
            </div>
            <div className="flex flex-col items-center justify-center py-24 px-8">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl flex items-center justify-center mb-6">
                <MessageSquare size={40} className="text-gray-600" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Нет сообщений</h3>
              <p className="text-gray-500 text-sm text-center leading-relaxed">
                Здесь появятся чаты с кандидатами после их откликов на ваши вакансии
              </p>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="animate-in">
            <div className="p-4 md:p-6 border-b border-white/5 bg-tj-bg/80 backdrop-blur-xl">
              <h1 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Мой профиль</h1>
            </div>
            
            <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
              {/* Карточка профиля */}
              <div className="relative bg-gradient-to-br from-tj-card to-tj-card/50 border border-white/5 rounded-3xl p-6 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-tj-accent/20 to-transparent rounded-full blur-2xl"></div>
                
                <div className="relative flex items-center space-x-5">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-tj-accent via-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl text-white font-black shadow-xl shadow-blue-500/20">
                      {user?.name?.charAt(0) || 'E'}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-lg flex items-center justify-center border-2 border-tj-card">
                      <Building2 size={12} className="text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg">{user?.name || 'Работодатель'}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="px-2.5 py-1 bg-tj-accent/10 text-tj-accent text-[10px] font-bold uppercase rounded-lg">
                        Работодатель
                      </span>
                      <span className="px-2.5 py-1 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase rounded-lg">
                        PRO
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Поля профиля */}
              <div className="space-y-4">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Информация</p>
                
                <div className="space-y-1.5">
                  <label className="tj-label">Email</label>
                  <input 
                    type="email" 
                    value={user?.email || 'employer@tjobs.tj'}
                    readOnly
                    className="tj-input opacity-70"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="tj-label">Компания</label>
                  <input 
                    type="text" 
                    placeholder="Название компании"
                    className="tj-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="tj-label">Телефон</label>
                  <input 
                    type="tel" 
                    placeholder="+992 XXX XX XX XX"
                    className="tj-input"
                  />
                </div>
              </div>

              {/* Выход - только на мобильном */}
              <div className="pt-4 md:hidden">
                <button 
                  onClick={onLogout}
                  className="group w-full flex items-center justify-center space-x-3 p-4 bg-red-500/5 hover:bg-red-500/10 rounded-2xl border border-red-500/10 hover:border-red-500/20 transition-all active:scale-[0.98]"
                >
                  <LogOut size={16} className="text-red-400 group-hover:text-red-300" />
                  <span className="font-bold text-red-400 group-hover:text-red-300 text-xs uppercase tracking-wide">Выйти из аккаунта</span>
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      navItems={navItems}
      user={user}
      userRole="employer"
      onLogout={onLogout}
      badgeCounts={{ chats: 0 }}
    >
      {renderContent()}
    </Layout>
  );
}
