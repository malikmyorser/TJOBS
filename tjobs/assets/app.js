/*
 * TJOBS - Mobile Web App
 * Поиск работы в Таджикистане
 */

// Стили
import './styles/app.css';

// React
import React from 'react';
import { createRoot } from 'react-dom/client';

// Компоненты
import App from './react/App';

// Монтирование React-приложения
document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app');
    if (appContainer) {
        const root = createRoot(appContainer);
        root.render(<App />);
        console.log('🚀 TJOBS загружен | Таджикистан | TJS');
    } else {
        console.error('❌ Контейнер #app не найден');
    }
});
