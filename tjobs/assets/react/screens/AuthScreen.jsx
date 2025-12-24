import React, { useState } from 'react';
import { 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  Eye, 
  EyeOff 
} from 'lucide-react';

/**
 * AuthScreen - Экран авторизации
 * Вход / Регистрация / Google OAuth
 */
export default function AuthScreen({ onSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Имитация запроса к API
    setTimeout(() => {
      setIsLoading(false);
      onSuccess({ email: formData.email, name: formData.name });
    }, 1000);
  };

  const handleGoogleAuth = () => {
    setIsLoading(true);
    // TODO: Реальная интеграция с Google OAuth
    setTimeout(() => {
      setIsLoading(false);
      onSuccess({ email: 'user@gmail.com', name: 'Google User' });
    }, 1000);
  };

  const GoogleIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );

  // Стиль для инпутов с иконкой слева
  const inputWithIconStyle = {
    paddingLeft: '3rem'
  };

  // Стиль для инпутов с иконками с обеих сторон
  const inputWithBothIconsStyle = {
    paddingLeft: '3rem',
    paddingRight: '3rem'
  };

  return (
    <div className="tj-container items-center justify-center">
      <div className="flex-1 w-full max-w-md px-6 md:px-8 py-8 md:py-12 flex flex-col mx-auto">
        
        {/* Логотип */}
        <div className="text-center mb-8 md:mb-10 mt-4 md:mt-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl mb-4 shadow-lg shadow-blue-600/40 transform rotate-3 transition-transform hover:rotate-0 duration-500">
            <span className="text-3xl font-bold italic -rotate-3 transition-transform duration-500">TJ</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">TJOBS</h1>
          <p className="text-gray-400 text-sm mt-2">Поиск работы в Таджикистане</p>
        </div>

        {/* Переключатель Вход/Регистрация */}
        <div className="relative bg-[#0b0c10] p-1.5 rounded-2xl mb-10 flex items-center h-[54px]">
          <div 
            className={`absolute h-[42px] w-[calc(50%-6px)] bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl transition-all duration-300 ease-out shadow-lg shadow-blue-600/40 ${
              isLogin ? 'translate-x-0' : 'translate-x-full'
            }`}
          />
          <button 
            onClick={() => setIsLogin(true)}
            className={`relative z-10 flex-1 py-3 text-sm font-semibold transition-colors duration-300 ${
              isLogin ? 'text-white' : 'text-gray-500'
            }`}
          >
            Вход
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`relative z-10 flex-1 py-3 text-sm font-semibold transition-colors duration-300 ${
              !isLogin ? 'text-white' : 'text-gray-500'
            }`}
          >
            Регистрация
          </button>
        </div>

        {/* Форма */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Поле Имя (только для регистрации) */}
          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
            !isLogin ? 'max-h-32 opacity-100 mb-5' : 'max-h-0 opacity-0 mb-0 pointer-events-none'
          }`}>
            <div className="space-y-1.5">
              <label className="tj-label">Имя пользователя</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
                <input 
                  type="text"
                  placeholder="Ваше имя"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="tj-input"
                  style={inputWithIconStyle}
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="tj-label">Электронная почта</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-500 transition-colors pointer-events-none" />
              <input 
                type="email"
                placeholder="email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="tj-input"
                style={inputWithIconStyle}
                required
              />
            </div>
          </div>

          {/* Пароль */}
          <div className="space-y-1.5">
            <label className="tj-label">Пароль</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-500 transition-colors pointer-events-none" />
              <input 
                type={showPassword ? "text" : "password"}
                placeholder="Минимум 8 символов"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="tj-input"
                style={inputWithBothIconsStyle}
                required
                minLength={8}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Забыли пароль (только для входа) */}
          <div className={`text-right transition-all duration-300 ${
            isLogin ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}>
            <button type="button" className="text-xs font-medium text-blue-500 hover:text-blue-400 transition-colors">
              Забыли пароль?
            </button>
          </div>

          {/* Кнопка отправки */}
          <button 
            type="submit"
            disabled={isLoading}
            className="group relative w-full mt-6 disabled:opacity-50"
          >
            {/* Градиентный фон */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Основная кнопка */}
            <div className="relative flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-indigo-600 text-white font-bold py-4 px-6 rounded-2xl shadow-xl shadow-blue-600/30 transition-all duration-300 active:scale-[0.98]">
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span className="text-sm uppercase tracking-wider">{isLogin ? 'Войти в систему' : 'Создать аккаунт'}</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
            </div>
          </button>
        </form>

        {/* Разделитель */}
        <div className="flex items-center my-10 text-gray-600">
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
          <span className="px-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">или</span>
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
        </div>

        {/* Google OAuth - Стильная кнопка */}
        <button 
          type="button"
          onClick={handleGoogleAuth}
          disabled={isLoading}
          className="group relative overflow-hidden rounded-2xl p-[1px] transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 active:scale-[0.98] disabled:opacity-50"
          style={{
            background: 'linear-gradient(135deg, #4285F4, #34A853, #FBBC05, #EA4335)'
          }}
        >
          <div className="relative flex items-center justify-center space-x-3 bg-[#1a1d23] hover:bg-[#22252e] rounded-[15px] py-4 px-6 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[15px]" />
            <GoogleIcon />
            <span className="relative font-bold text-sm text-white">Войти через Google</span>
          </div>
        </button>

        {/* Правила сервиса */}
        <p className="mt-12 text-center text-[11px] text-gray-500 leading-relaxed uppercase tracking-tight">
          Продолжая, вы соглашаетесь с <br/>
          <span className="text-blue-500 cursor-pointer hover:underline font-bold">правилами сервиса</span>
        </p>
      </div>
    </div>
  );
}
