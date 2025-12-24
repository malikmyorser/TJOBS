import React from 'react';
import Sidebar from './Sidebar';
import MobileTabBar from './MobileTabBar';

/**
 * Layout - Адаптивный макет приложения
 * Desktop: Sidebar слева + контент справа
 * Mobile: Контент + TabBar снизу
 */
export default function Layout({ 
  children, 
  activeTab, 
  onTabChange, 
  navItems, 
  user, 
  userRole,
  onLogout,
  badgeCounts = {}
}) {
  return (
    <div className="min-h-screen bg-tj-bg">
      {/* Desktop: Sidebar + Content */}
      <div className="flex">
        {/* Sidebar - только на десктопе */}
        <Sidebar 
          activeTab={activeTab}
          onTabChange={onTabChange}
          navItems={navItems}
          user={user}
          userRole={userRole}
          onLogout={onLogout}
          badgeCounts={badgeCounts}
        />
        
        {/* Main Content */}
        <main className="flex-1 md:ml-64 min-h-screen pb-20 md:pb-0">
          {children}
        </main>
      </div>
      
      {/* Mobile: Bottom Tab Bar */}
      <MobileTabBar 
        activeTab={activeTab}
        onTabChange={onTabChange}
        navItems={navItems}
        badgeCounts={badgeCounts}
      />
    </div>
  );
}

