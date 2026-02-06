
import React from 'react';
import { ViewType } from '../types';

interface NavigationProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  onLogout: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView, onLogout }) => {
  const navItems = [
    { id: ViewType.DASHBOARD, label: '대시보드', icon: 'fa-chart-pie' },
    { id: ViewType.SCAN, label: '영수증 스캔', icon: 'fa-camera' },
    { id: ViewType.HISTORY, label: '내역 관리', icon: 'fa-receipt' },
    { id: ViewType.SETTINGS, label: '설정', icon: 'fa-cog' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-around items-center z-50 md:top-0 md:bottom-auto md:flex-col md:w-64 md:h-screen md:border-r md:border-t-0 md:justify-start md:pt-10">
      <div className="hidden md:flex items-center mb-10 px-4">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white mr-3">
          <i className="fas fa-school text-xl"></i>
        </div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">EduReceipt</h1>
      </div>
      
      <div className="flex w-full justify-around md:flex-col md:gap-2 md:flex-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex flex-col items-center md:flex-row md:px-4 md:py-3 md:rounded-xl transition-all ${
              currentView === item.id
                ? 'text-indigo-600 md:bg-indigo-50'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <i className={`fas ${item.icon} text-lg mb-1 md:mb-0 md:mr-4 md:w-6`}></i>
            <span className="text-xs md:text-base font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="hidden md:block w-full px-4 mb-6">
        <button 
          onClick={onLogout}
          className="w-full flex items-center px-4 py-3 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
        >
          <i className="fas fa-sign-out-alt mr-4 w-6"></i>
          <span className="font-medium">로그아웃</span>
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
