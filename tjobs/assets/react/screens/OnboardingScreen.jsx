import React, { useState } from 'react';
import { 
  ArrowRight, 
  ChevronLeft,
  Camera,
  Check,
  User,
  ChevronDown,
  Search,
  Briefcase,
  Building2
} from 'lucide-react';

// Данные
const MONTHS = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

const PROFESSIONS = {
  "IT и Разработка": [
    "Frontend разработчик", "Backend разработчик", "Fullstack разработчик",
    "iOS/Android разработчик", "QA инженер", "DevOps-инженер"
  ],
  "Дизайн и Арт": [
    "UX/UI дизайнер", "Графический дизайнер", "Веб-дизайнер",
    "3D-моделлер", "Иллюстратор"
  ],
  "Маркетинг и PR": [
    "SMM-менеджер", "Копирайтер", "Таргетолог", "SEO-специалист"
  ],
  "Ремесло и Быт": [
    "Электрик", "Сантехник", "Автомеханик", "Сварщик", "Повар"
  ],
  "Сфера услуг": [
    "Фитнес-тренер", "Парикмахер", "Мастер маникюра", "Массажист"
  ],
  "Образование": [
    "Репетитор", "Учитель музыки", "Психолог", "Переводчик"
  ]
};

const LOCATIONS = {
  "Душанбе": ["Душанбе"],
  "Согдийская область": ["Худжанд", "Истаравшан", "Канибадам", "Исфара", "Пенджикент"],
  "Хатлонская область": ["Бохтар", "Куляб", "Нурек", "Дангара"],
  "ГБАО": ["Хорог"],
  "РРП": ["Вахдат", "Турсунзаде", "Гиссар", "Рогун"]
};

/**
 * OnboardingScreen - Экран настройки профиля после регистрации
 * 4 шага: Роль → Личные данные → Профессия → Локация
 */
export default function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState(null);
  const [showProfessionPicker, setShowProfessionPicker] = useState(false);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: "",
    birthDay: "",
    birthMonth: "",
    birthYear: "",
    avatar: null,
    category: "",
    profession: "",
    region: "",
    city: ""
  });

  const totalSteps = 4;

  const nextStep = () => step < totalSteps && setStep(step + 1);
  const prevStep = () => step > 1 && setStep(step - 1);

  const isStepValid = () => {
    if (step === 1) return selectedRole !== null;
    if (step === 2) {
      return formData.fullName.trim().length >= 2 && 
             formData.birthDay && 
             formData.birthMonth && 
             formData.birthYear.length === 4;
    }
    if (step === 3) return formData.category && formData.profession;
    if (step === 4) return formData.region && formData.city;
    return false;
  };

  const handleComplete = () => {
    onComplete(selectedRole);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData({ ...formData, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="tj-container min-h-screen items-center">
      
      {/* Picker профессий (модалка) */}
      {showProfessionPicker && (
        <div className="fixed inset-0 z-50 bg-tj-bg flex flex-col animate-in">
          <div className="p-6 flex items-center justify-between border-b border-tj-border max-w-md mx-auto w-full">
            <h3 className="text-lg font-bold text-white">Выберите профессию</h3>
            <button 
              onClick={() => setShowProfessionPicker(false)} 
              className="p-2 bg-gray-800 rounded-full text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </div>
          <div className="p-4 bg-tj-card">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="text" 
                placeholder="Поиск профессии..." 
                className="tj-input pl-11"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
            {PROFESSIONS[formData.category]?.map((p) => (
              <button
                key={p}
                onClick={() => {
                  setFormData({...formData, profession: p});
                  setShowProfessionPicker(false);
                }}
                className={`w-full p-5 rounded-2xl border text-left flex items-center justify-between transition-all active:scale-[0.98] ${
                  formData.profession === p 
                  ? 'bg-tj-accent/10 border-tj-accent text-tj-accent' 
                  : 'bg-tj-card border-tj-border text-gray-300 hover:bg-tj-card-hover'
                }`}
              >
                <span className="font-medium">{p}</span>
                {formData.profession === p && (
                  <div className="bg-tj-accent p-1 rounded-full">
                    <Check size={14} className="text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col relative w-full max-w-md mx-auto">
        {/* Кнопка назад */}
        {step > 1 && (
          <button 
            onClick={prevStep} 
            className="absolute left-6 top-8 z-20 p-2 bg-gray-800/50 rounded-full hover:bg-gray-700 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
        )}

        <div className="flex-1 flex flex-col px-8 pt-16 pb-12">
          
          {/* ШАГ 1: Выбор роли */}
          {step === 1 && (
            <div className="flex-1 flex flex-col justify-center animate-in">
              <header className="mb-10 text-center">
                <h2 className="text-2xl font-bold mb-2 text-white">Кто вы в системе?</h2>
                <p className="text-gray-400 text-sm">Ваш путь начнется здесь</p>
              </header>
              
              <div className="relative bg-tj-bg p-1.5 rounded-2xl mb-8 flex items-center h-[54px]">
                <div className={`absolute h-[42px] w-[calc(50%-6px)] bg-tj-accent rounded-xl transition-all duration-300 shadow-lg shadow-blue-900/40 ${
                  selectedRole === 'worker' ? 'translate-x-0' : selectedRole === 'employer' ? 'translate-x-full' : 'opacity-0'
                }`} />
                <button 
                  onClick={() => setSelectedRole('worker')} 
                  className={`relative z-10 flex-1 py-3 text-sm font-semibold transition-colors duration-300 flex items-center justify-center space-x-2 ${
                    selectedRole === 'worker' ? 'text-white' : 'text-gray-500'
                  }`}
                >
                  <Briefcase size={18} />
                  <span>Работник</span>
                </button>
                <button 
                  onClick={() => setSelectedRole('employer')} 
                  className={`relative z-10 flex-1 py-3 text-sm font-semibold transition-colors duration-300 flex items-center justify-center space-x-2 ${
                    selectedRole === 'employer' ? 'text-white' : 'text-gray-500'
                  }`}
                >
                  <Building2 size={18} />
                  <span>Работодатель</span>
                </button>
              </div>
              
              <div className="bg-tj-input border border-tj-border rounded-3xl p-6 min-h-[140px] flex items-center text-center">
                {!selectedRole ? (
                  <p className="text-gray-500 text-sm italic w-full">Выберите роль, чтобы продолжить</p>
                ) : (
                  <p className="text-gray-300 text-sm leading-relaxed animate-in">
                    {selectedRole === 'worker' 
                      ? "Найдите работу мечты в Таджикистане и общайтесь с заказчиками напрямую." 
                      : "Публикуйте вакансии и находите лучших специалистов для вашего проекта."
                    }
                  </p>
                )}
              </div>
            </div>
          )}

          {/* ШАГ 2: Личная информация */}
          {step === 2 && (
            <div className="flex-1 flex flex-col justify-center animate-in">
              <header className="mb-6 text-center">
                <h2 className="text-2xl font-bold mb-2 text-white">Личная информация</h2>
                <p className="text-gray-400 text-sm">Давайте познакомимся</p>
              </header>

              {/* Аватар */}
              <div className="flex flex-col items-center mb-8">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full bg-tj-bg border-2 border-tj-accent/30 overflow-hidden flex items-center justify-center">
                    {formData.avatar ? (
                      <img src={formData.avatar} className="w-full h-full object-cover" alt="Avatar" />
                    ) : (
                      <User size={54} className="text-gray-700" />
                    )}
                  </div>
                  <label className="absolute bottom-1 right-1 bg-tj-accent p-2.5 rounded-full cursor-pointer hover:bg-tj-accent-hover transition-all border-2 border-tj-bg-secondary">
                    <Camera size={20} />
                    <input type="file" className="hidden" onChange={handleAvatarChange} accept="image/*" />
                  </label>
                </div>
              </div>

              {/* Форма */}
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <label className="tj-label">ФИО</label>
                  <input 
                    type="text" 
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    className="tj-input"
                    placeholder="Ваше полное имя"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="tj-label">Дата рождения</label>
                  <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-3">
                      <input 
                        type="number" 
                        placeholder="ДД" 
                        value={formData.birthDay} 
                        onChange={(e) => e.target.value.length <= 2 && setFormData({...formData, birthDay: e.target.value})} 
                        className="tj-input text-center px-2" 
                      />
                    </div>
                    <div className="col-span-5 relative">
                      <button
                        type="button"
                        onClick={() => setShowMonthPicker(!showMonthPicker)}
                        className="tj-input w-full flex items-center justify-between text-left"
                      >
                        <span className={formData.birthMonth ? 'text-white' : 'text-gray-500'}>
                          {formData.birthMonth ? MONTHS[formData.birthMonth - 1] : 'Месяц'}
                        </span>
                        <ChevronDown 
                          size={16} 
                          className={`text-gray-500 transition-transform duration-200 ${showMonthPicker ? 'rotate-180' : ''}`} 
                        />
                      </button>
                      
                      {/* Кастомный dropdown месяцев */}
                      {showMonthPicker && (
                        <>
                          {/* Backdrop для закрытия */}
                          <div 
                            className="fixed inset-0 z-40" 
                            onClick={() => setShowMonthPicker(false)}
                          />
                          <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-tj-card border border-white/10 rounded-xl shadow-2xl shadow-black/50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="max-h-[240px] overflow-y-auto custom-scrollbar">
                              {MONTHS.map((month, index) => (
                                <button
                                  key={month}
                                  type="button"
                                  onClick={() => {
                                    setFormData({...formData, birthMonth: index + 1});
                                    setShowMonthPicker(false);
                                  }}
                                  className={`w-full px-4 py-3 text-left text-sm transition-all flex items-center justify-between group ${
                                    formData.birthMonth === index + 1
                                      ? 'bg-tj-accent/20 text-tj-accent font-semibold'
                                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                  }`}
                                >
                                  <span>{month}</span>
                                  {formData.birthMonth === index + 1 && (
                                    <Check size={16} className="text-tj-accent" />
                                  )}
                                </button>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                    <div className="col-span-4">
                      <input 
                        type="number" 
                        placeholder="ГГГГ" 
                        value={formData.birthYear} 
                        onChange={(e) => e.target.value.length <= 4 && setFormData({...formData, birthYear: e.target.value})} 
                        className="tj-input text-center px-2" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ШАГ 3: Сфера деятельности */}
          {step === 3 && (
            <div className="flex-1 flex flex-col justify-center animate-in">
              <header className="mb-6 text-center">
                <h2 className="text-2xl font-bold mb-1 text-white">Сфера деятельности</h2>
                <p className="text-gray-400 text-sm">Чем вы планируете заниматься?</p>
              </header>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="tj-label">Категория</label>
                  <div className="space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar pr-1">
                    {Object.keys(PROFESSIONS).map(cat => (
                      <button 
                        key={cat} 
                        onClick={() => setFormData({...formData, category: cat, profession: ""})} 
                        className={`w-full py-3 px-4 rounded-xl border text-sm text-left transition-all flex items-center justify-between active:scale-[0.98] ${
                          formData.category === cat 
                            ? 'bg-tj-accent/10 border-tj-accent text-tj-accent font-bold' 
                            : 'bg-tj-bg border-tj-border text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        {cat}
                        {formData.category === cat && <div className="w-1.5 h-1.5 bg-tj-accent rounded-full" />}
                      </button>
                    ))}
                  </div>
                </div>
                
                {formData.category && (
                  <div className="space-y-2 animate-in">
                    <label className="tj-label">Профессия</label>
                    <button 
                      onClick={() => setShowProfessionPicker(true)}
                      className="w-full tj-input flex items-center justify-between text-left"
                    >
                      <span className={formData.profession ? 'text-white' : 'text-gray-600 italic'}>
                        {formData.profession || "Выбрать из списка..."}
                      </span>
                      <ChevronDown className="text-gray-500" size={18} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ШАГ 4: Местоположение */}
          {step === 4 && (
            <div className="flex-1 flex flex-col justify-center animate-in">
              <header className="mb-8 text-center">
                <h2 className="text-2xl font-bold mb-2 text-white">Местоположение</h2>
                <p className="text-gray-400 text-sm">Где вы планируете работать?</p>
              </header>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="tj-label">Область</label>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(LOCATIONS).map(reg => (
                      <button 
                        key={reg} 
                        onClick={() => setFormData({...formData, region: reg, city: ""})} 
                        className={`py-2 px-4 rounded-full border text-xs transition-all active:scale-95 ${
                          formData.region === reg 
                            ? 'bg-tj-accent border-tj-accent text-white font-bold' 
                            : 'bg-gray-800/50 border-gray-700/50 text-gray-400 hover:border-gray-500'
                        }`}
                      >
                        {reg}
                      </button>
                    ))}
                  </div>
                </div>
                
                {formData.region && (
                  <div className="space-y-2 animate-in">
                    <label className="tj-label">Город</label>
                    <div className="grid grid-cols-2 gap-2 max-h-[180px] overflow-y-auto pr-2 custom-scrollbar">
                      {LOCATIONS[formData.region].map(city => (
                        <button 
                          key={city} 
                          onClick={() => setFormData({...formData, city: city})} 
                          className={`py-3.5 px-4 rounded-xl border text-xs flex items-center justify-between transition-all active:scale-[0.97] ${
                            formData.city === city 
                              ? 'bg-tj-accent/10 border-tj-accent text-tj-accent font-bold' 
                              : 'bg-tj-bg border-tj-border text-gray-400 hover:border-gray-700'
                          }`}
                        >
                          <span className="truncate mr-2">{city}</span>
                          {formData.city === city && <Check size={14} />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Кнопка продолжения */}
          <div className="mt-auto pt-8">
            <button 
              disabled={!isStepValid()} 
              onClick={step === totalSteps ? handleComplete : nextStep} 
              className={`tj-btn flex items-center justify-center space-x-3 ${
                isStepValid() 
                  ? 'tj-btn-primary' 
                  : 'bg-gray-800 text-gray-600 cursor-not-allowed opacity-40'
              }`}
            >
              <span>{step === totalSteps ? "Завершить" : "Продолжить"}</span>
              <ArrowRight size={20} className={isStepValid() ? "animate-pulse" : ""} />
            </button>
          </div>
          
          {/* Индикатор шагов */}
          <div className="flex items-center justify-center space-x-2 mt-8">
            {[1, 2, 3, 4].map(s => (
              <div 
                key={s} 
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  step === s ? 'w-6 bg-tj-accent' : 'w-1.5 bg-gray-700'
                }`} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

