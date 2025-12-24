import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Briefcase, 
  MessageSquare, 
  User, 
  MapPin,
  Clock,
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  Plus,
  X,
  LogOut,
  Building2,
  DollarSign,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import Layout from '../components/Layout';

// Демо-данные вакансий
const MOCK_VACANCIES = [
  { 
    id: 1, 
    title: 'Middle Frontend Developer', 
    company: 'ТехноЛаб', 
    city: 'Душанбе', 
    salary: '12,000 - 15,000 TJS', 
    tags: ['React', 'TypeScript'], 
    description: 'Ищем крутого разработчика для создания финтех-платформы. Опыт от 3 лет.',
    experience: '3-5 лет'
  },
  { 
    id: 2, 
    title: 'UX/UI Designer', 
    company: 'Креатив Агентство', 
    city: 'Удаленно', 
    salary: '8,000 - 10,000 TJS', 
    tags: ['Figma', 'UX Research'], 
    description: 'Нужно проектировать сложные интерфейсы для мобильных приложений.',
    experience: '2-3 года'
  },
  { 
    id: 3, 
    title: 'Backend Node.js Engineer', 
    company: 'CloudSystems', 
    city: 'Душанбе', 
    salary: '15,000 TJS', 
    tags: ['Node.js', 'PostgreSQL'], 
    description: 'Разработка высоконагруженных сервисов на микросервисной архитектуре.',
    experience: '5+ лет'
  },
  { 
    id: 4, 
    title: 'SMM-менеджер', 
    company: 'BrandMaker', 
    city: 'Худжанд', 
    salary: '4,500 TJS', 
    tags: ['Instagram', 'Content'], 
    description: 'Ведение соцсетей крупного бренда электроники.',
    experience: '1-2 года'
  }
];

// Категории профессий
const JOB_CATEGORIES = [
  { id: 'it', title: 'IT и Технологии', jobs: ['Frontend разработчик', 'Backend разработчик', 'UX/UI дизайнер', 'QA-инженер'] },
  { id: 'marketing', title: 'Маркетинг', jobs: ['SMM-менеджер', 'Копирайтер', 'Таргетолог'] },
  { id: 'craft', title: 'Ремесло', jobs: ['Электрик', 'Сантехник', 'Автомеханик'] }
];

/**
 * WorkerDashboard - Личный кабинет работника
 * Адаптивный дизайн: Desktop с Sidebar, Mobile с TabBar
 */
export default function WorkerDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('jobs');
  const [selectedVacancy, setSelectedVacancy] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showRolePicker, setShowRolePicker] = useState(false);
  
  // Отклики пользователя
  const [myApplications, setMyApplications] = useState([]);
  
  // Профили (роли) пользователя
  const [userRoles, setUserRoles] = useState([
    { id: 1, role: "Frontend Developer", category: "IT и Технологии", isActive: true }
  ]);

  const activeRole = userRoles.find(r => r.isActive);

  const handleApply = (vacancy) => {
    if (!myApplications.find(a => a.id === vacancy.id)) {
      setMyApplications([...myApplications, { ...vacancy, appliedDate: 'Сегодня', status: 'Отправлено' }]);
    }
    setSelectedVacancy(null);
    setActiveTab('applications');
  };

  const switchRole = (id) => {
    setUserRoles(userRoles.map(r => ({ ...r, isActive: r.id === id })));
  };

  const addNewRole = (jobName, catName) => {
    const newRole = {
      id: Date.now(),
      role: jobName,
      category: catName,
      isActive: true
    };
    setUserRoles(userRoles.map(r => ({ ...r, isActive: false })).concat(newRole));
    setShowRolePicker(false);
  };

  const navItems = [
    { id: 'jobs', label: 'Вакансии', icon: Search },
    { id: 'applications', label: 'Отклики', icon: Briefcase },
    { id: 'chat', label: 'Чат', icon: MessageSquare },
    { id: 'roles', label: 'Роли', icon: BriefcaseBusiness },
    { id: 'profile', label: 'Профиль', icon: User },
  ];

  // Рендер детальной вакансии
  const renderVacancyDetail = () => (
    <div className="fixed inset-0 z-50 bg-tj-bg animate-in flex flex-col">
      {/* Хедер */}
      <div className="p-4 border-b border-white/5 flex items-center bg-tj-bg/80 backdrop-blur-xl">
        <button onClick={() => setSelectedVacancy(null)} className="p-2.5 bg-white/5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all">
          <ArrowLeft size={20} />
        </button>
        <span className="ml-3 font-black text-white uppercase text-xs tracking-widest">Вакансия</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar max-w-3xl mx-auto w-full">
        {/* Заголовок */}
        <div className="space-y-3">
          <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">{selectedVacancy.title}</h2>
          <div className="flex items-center flex-wrap gap-3">
            <span className="px-3 py-1.5 bg-tj-accent/10 text-tj-accent font-bold text-xs uppercase rounded-lg">
              {selectedVacancy.company}
            </span>
            <span className="flex items-center text-gray-400 text-xs">
              <MapPin size={12} className="mr-1" /> {selectedVacancy.city}
            </span>
          </div>
        </div>
        
        {/* Статистика */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-tj-card to-tj-card/50 border border-white/5 rounded-2xl p-4">
            <p className="text-[10px] text-gray-500 uppercase font-bold mb-2">Зарплата</p>
            <p className="text-white font-black text-lg">{selectedVacancy.salary}</p>
          </div>
          <div className="bg-gradient-to-br from-tj-card to-tj-card/50 border border-white/5 rounded-2xl p-4">
            <p className="text-[10px] text-gray-500 uppercase font-bold mb-2">Опыт</p>
            <p className="text-white font-black text-lg">{selectedVacancy.experience}</p>
          </div>
        </div>
        
        {/* Описание */}
        <div className="bg-gradient-to-br from-tj-card to-tj-card/50 border border-white/5 rounded-2xl p-5 space-y-3">
          <h4 className="text-white font-bold text-sm uppercase tracking-wide">Описание</h4>
          <p className="text-gray-400 text-sm leading-relaxed">{selectedVacancy.description}</p>
        </div>
        
        {/* Теги */}
        <div className="flex flex-wrap gap-2">
          {selectedVacancy.tags.map(tag => (
            <span key={tag} className="px-4 py-2 bg-gradient-to-r from-tj-accent/10 to-blue-600/5 border border-tj-accent/20 text-tj-accent text-xs rounded-xl uppercase font-bold">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      {/* Кнопка отклика */}
      <div className="p-6 bg-gradient-to-t from-tj-bg via-tj-bg to-transparent border-t border-white/5 max-w-3xl mx-auto w-full">
        <button 
          onClick={() => handleApply(selectedVacancy)}
          className="group relative w-full overflow-hidden rounded-2xl transition-all active:scale-[0.98]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
          <div className="relative flex items-center justify-center space-x-3 py-4 px-6">
            <Check size={20} strokeWidth={3} className="text-white" />
            <span className="font-bold text-white uppercase tracking-wide">Откликнуться</span>
          </div>
        </button>
      </div>
    </div>
  );

  // Рендер контента вкладки
  const renderContent = () => {
    switch (activeTab) {
      case 'jobs':
        return (
          <div className="animate-in">
            {/* Хедер поиска */}
            <div className="sticky top-0 z-20 bg-tj-bg/90 backdrop-blur-xl p-4 md:p-6 border-b border-white/5">
              <div className="max-w-4xl mx-auto">
                <h1 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight mb-4">Поиск работы</h1>
                
                <div className="flex gap-3 mb-4">
                  <div className="flex-1 relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-tj-accent transition-colors z-10" size={18} />
                    <input 
                      type="text"
                      placeholder="Профессия, компания..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="tj-input !pl-12 py-3"
                    />
                  </div>
                  <button className="p-3 bg-tj-card border border-white/5 rounded-xl text-gray-400 hover:text-tj-accent hover:border-tj-accent/30 transition-all">
                    <Filter size={20} />
                  </button>
                </div>
                
                {/* Фильтр-теги */}
                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-tj-accent/20 to-blue-600/10 border border-tj-accent/40 rounded-full whitespace-nowrap hover:border-tj-accent/60 transition-all">
                    <span className="w-1.5 h-1.5 bg-tj-accent rounded-full animate-pulse"></span>
                    <span className="text-xs font-bold text-tj-accent">Для вас:</span>
                    <span className="text-xs font-semibold text-white">{activeRole?.role}</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-tj-card/80 border border-white/5 rounded-full whitespace-nowrap hover:border-white/15 hover:bg-tj-card transition-all group">
                    <MapPin size={12} className="text-gray-500 group-hover:text-gray-400" />
                    <span className="text-xs font-medium text-gray-400 group-hover:text-gray-300">Рядом со мной</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Список вакансий - Grid на десктопе */}
            <div className="p-4 md:p-6 max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOCK_VACANCIES.map((job) => (
                  <div 
                    key={job.id} 
                    onClick={() => setSelectedVacancy(job)}
                    className="group relative bg-gradient-to-br from-tj-card to-tj-card/50 border border-white/5 rounded-3xl p-5 hover:border-white/10 transition-all cursor-pointer active:scale-[0.98]"
                  >
                    <div className="absolute -inset-px bg-gradient-to-r from-tj-accent/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    <div className="relative">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="text-white font-bold text-base leading-tight group-hover:text-tj-accent transition-colors">{job.title}</h3>
                          <p className="text-tj-accent/80 font-bold text-xs uppercase mt-1">{job.company}</p>
                        </div>
                      </div>
                      
                      {/* Зарплата */}
                      <div className="flex items-center space-x-2 mb-4">
                        <DollarSign size={14} className="text-green-400" />
                        <span className="text-white font-black text-sm">{job.salary}</span>
                      </div>
                      
                      <div className="flex items-center gap-3 mb-4">
                        <span className="flex items-center px-2.5 py-1 bg-white/5 rounded-lg text-xs text-gray-400">
                          <MapPin size={12} className="mr-1.5 text-gray-500" /> {job.city}
                        </span>
                        <span className="flex items-center px-2.5 py-1 bg-white/5 rounded-lg text-xs text-gray-400">
                          <Clock size={12} className="mr-1.5 text-gray-500" /> 2ч назад
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                        {job.tags.map(tag => (
                          <span key={tag} className="px-3 py-1 bg-gradient-to-r from-tj-accent/10 to-blue-600/5 border border-tj-accent/20 text-tj-accent/80 text-[10px] rounded-lg uppercase font-bold">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'applications':
        return (
          <div className="animate-in">
            <div className="p-4 md:p-6 border-b border-white/5 bg-tj-bg/80 backdrop-blur-xl">
              <h1 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Мои отклики</h1>
            </div>
            <div className="p-4 md:p-6 max-w-4xl mx-auto">
              {myApplications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 px-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl flex items-center justify-center mb-6">
                    <Briefcase size={36} className="text-gray-600" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">Нет откликов</h3>
                  <p className="text-gray-500 text-sm text-center">Найдите интересную вакансию и отправьте отклик</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {myApplications.map((app) => (
                    <div key={app.id} className="group bg-gradient-to-br from-tj-card to-tj-card/50 border border-white/5 rounded-2xl p-4 hover:border-white/10 transition-all">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="text-white font-bold">{app.title}</h4>
                          <p className="text-gray-500 text-xs uppercase font-bold mt-1">{app.company}</p>
                          <span className="inline-flex items-center mt-3 px-3 py-1 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase rounded-lg border border-green-500/20">
                            <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                            {app.status}
                          </span>
                        </div>
                        <span className="text-[10px] text-gray-600 font-bold uppercase bg-white/5 px-2 py-1 rounded-lg">{app.appliedDate}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 'chat':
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
                Здесь появятся чаты с работодателями после ваших откликов
              </p>
            </div>
          </div>
        );

      case 'roles':
        return (
          <div className="animate-in">
            <div className="p-4 md:p-6 border-b border-white/5 bg-tj-bg/80 backdrop-blur-xl">
              <h1 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Мои Роли</h1>
            </div>
            <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-4">
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">
                Ваши активные профессии
              </p>
              
              {userRoles.map((role) => (
                <div 
                  key={role.id} 
                  onClick={() => switchRole(role.id)}
                  className={`group relative bg-gradient-to-br rounded-3xl p-5 transition-all cursor-pointer active:scale-[0.98] ${
                    role.isActive 
                      ? 'from-tj-accent/10 to-blue-600/5 border border-tj-accent/30' 
                      : 'from-tj-card to-tj-card/50 border border-white/5 opacity-60 hover:opacity-80'
                  }`}
                >
                  {role.isActive && (
                    <div className="absolute -inset-px bg-gradient-to-r from-tj-accent/20 to-transparent rounded-3xl"></div>
                  )}
                  <div className="relative flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-bold text-tj-accent/80 uppercase tracking-wide">
                        {role.category}
                      </span>
                      <h4 className="text-white font-bold text-base mt-1">{role.role}</h4>
                    </div>
                    {role.isActive && (
                      <div className="w-8 h-8 bg-gradient-to-br from-tj-accent to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                        <Check size={16} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                </div>
              ))}

              <button 
                onClick={() => setShowRolePicker(true)}
                className="group w-full py-6 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center space-y-3 text-gray-500 hover:border-tj-accent/40 hover:text-tj-accent transition-all active:scale-[0.98]"
              >
                <div className="w-12 h-12 bg-white/5 group-hover:bg-tj-accent/10 rounded-2xl flex items-center justify-center transition-all">
                  <Plus size={24} />
                </div>
                <span className="text-xs font-bold uppercase tracking-wide">
                  Добавить профессию
                </span>
              </button>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="animate-in">
            <div className="p-4 md:p-6 border-b border-white/5 bg-tj-bg/80 backdrop-blur-xl">
              <h1 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Профиль</h1>
            </div>
            <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
              {/* Карточка профиля */}
              <div className="relative bg-gradient-to-br from-tj-card to-tj-card/50 border border-white/5 rounded-3xl p-6 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-transparent rounded-full blur-2xl"></div>
                
                <div className="relative flex items-center space-x-5">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center text-2xl text-white font-black shadow-xl shadow-green-500/20">
                      {user?.name?.charAt(0) || 'W'}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-tj-accent rounded-lg flex items-center justify-center border-2 border-tj-card">
                      <BriefcaseBusiness size={12} className="text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg">{user?.name || 'Работник'}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="px-2.5 py-1 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase rounded-lg">
                        {activeRole?.role}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Выход - только на мобильном, на десктопе есть в сайдбаре */}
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
    <>
      {/* Picker ролей */}
      {showRolePicker && (
        <div className="fixed inset-0 z-50 bg-tj-bg flex flex-col animate-in">
          <div className="p-4 border-b border-white/5 flex items-center justify-between bg-tj-bg/80 backdrop-blur-xl">
            <h2 className="text-white font-black uppercase text-sm tracking-wide">Выбрать направление</h2>
            <button 
              onClick={() => setShowRolePicker(false)} 
              className="p-2.5 bg-white/5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-6 max-w-2xl mx-auto w-full">
            {JOB_CATEGORIES.map(cat => (
              <div key={cat.id}>
                <h3 className="text-tj-accent text-[10px] font-black uppercase tracking-widest mb-3 px-1">{cat.title}</h3>
                <div className="space-y-2">
                  {cat.jobs.map(job => (
                    <button 
                      key={job} 
                      onClick={() => addNewRole(job, cat.title)} 
                      className="group w-full text-left p-4 bg-gradient-to-br from-tj-card to-tj-card/50 border border-white/5 rounded-2xl text-sm font-medium text-gray-300 hover:text-white hover:border-tj-accent/30 hover:bg-tj-accent/5 transition-all active:scale-[0.98] flex items-center justify-between"
                    >
                      <span>{job}</span>
                      <Plus size={16} className="text-gray-600 group-hover:text-tj-accent transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Детальная вакансия */}
      {selectedVacancy && renderVacancyDetail()}

      <Layout
        activeTab={activeTab}
        onTabChange={setActiveTab}
        navItems={navItems}
        user={user}
        userRole="worker"
        onLogout={onLogout}
        badgeCounts={{ applications: myApplications.length }}
      >
        {renderContent()}
      </Layout>
    </>
  );
}
