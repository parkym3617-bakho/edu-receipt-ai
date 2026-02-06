
import React, { useState, useEffect } from 'react';
import { ViewType, ReceiptData } from './types';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Scanner from './components/Scanner';
import History from './components/History';
import Login from './components/Login';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.DASHBOARD);
  const [receipts, setReceipts] = useState<ReceiptData[]>([]);

  // Auth persistence
  useEffect(() => {
    const authStatus = localStorage.getItem('eduAuth');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('eduAuth', 'true');
  };

  const handleLogout = () => {
    if (confirm('로그아웃 하시겠습니까?')) {
      setIsAuthenticated(false);
      localStorage.removeItem('eduAuth');
    }
  };

  // Load sample data if empty
  useEffect(() => {
    if (!isAuthenticated) return;
    
    const saved = localStorage.getItem('eduReceipts');
    if (saved) {
      setReceipts(JSON.parse(saved));
    } else {
      const initialData: ReceiptData[] = [
        {
          id: '1',
          merchantName: '알파문구 신촌점',
          date: '2024-05-15',
          totalAmount: 12500,
          mainCategory: '운영비',
          subCategory: '사무용품',
          calculationDetails: 'A4용지 5,000원 * 2개 = 10,000원 외 1종',
          imageUrl: 'https://picsum.photos/400/600?random=1',
          processedAt: new Date().toISOString(),
          items: [{ name: 'A4용지', price: 5000, quantity: 2 }]
        },
        {
          id: '2',
          merchantName: '메가커피 학교앞점',
          date: '2024-05-10',
          totalAmount: 32000,
          mainCategory: '협의회비',
          subCategory: '간담회 다과',
          calculationDetails: '아메리카노 2,000원 * 16잔 = 32,000원',
          imageUrl: 'https://picsum.photos/400/600?random=2',
          processedAt: new Date().toISOString(),
          items: [{ name: '아메리카노', price: 2000, quantity: 16 }]
        },
        {
          id: '3',
          merchantName: '카카오택시',
          date: '2024-05-08',
          totalAmount: 8500,
          mainCategory: '교통비',
          subCategory: '시내출장',
          calculationDetails: '학교 - 교육지원청 왕복 택시비 8,500원',
          imageUrl: 'https://picsum.photos/400/600?random=3',
          processedAt: new Date().toISOString(),
          items: [{ name: '택시비', price: 8500, quantity: 1 }]
        }
      ];
      setReceipts(initialData);
      localStorage.setItem('eduReceipts', JSON.stringify(initialData));
    }
  }, [isAuthenticated]);

  const handleNewReceipt = (data: ReceiptData) => {
    const updated = [data, ...receipts];
    setReceipts(updated);
    localStorage.setItem('eduReceipts', JSON.stringify(updated));
    setCurrentView(ViewType.HISTORY);
    
    const toast = document.createElement('div');
    toast.className = 'fixed top-10 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-8 py-4 rounded-2xl shadow-2xl z-[100] font-bold animate-bounce flex items-center gap-3';
    toast.innerHTML = '<i class="fas fa-check-circle"></i> 영수증 행정 분류가 완료되었습니다!';
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('opacity-0', 'transition-opacity');
      setTimeout(() => document.body.removeChild(toast), 500);
    }, 3000);
  };

  const handleDeleteReceipt = (id: string) => {
    if (confirm('이 행정 내역을 삭제하시겠습니까? 관련 데이터가 모두 삭제됩니다.')) {
      const updated = receipts.filter(r => r.id !== id);
      setReceipts(updated);
      localStorage.setItem('eduReceipts', JSON.stringify(updated));
    }
  };

  const renderView = () => {
    switch (currentView) {
      case ViewType.DASHBOARD:
        return <Dashboard receipts={receipts} />;
      case ViewType.SCAN:
        return <Scanner onProcessed={handleNewReceipt} />;
      case ViewType.HISTORY:
        return <History receipts={receipts} onDelete={handleDeleteReceipt} />;
      case ViewType.SETTINGS:
        return (
          <div className="p-10 flex flex-col items-center justify-center min-h-[60vh] text-gray-500">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <i className="fas fa-user-cog text-3xl opacity-30"></i>
            </div>
            <h2 className="text-xl font-bold text-gray-800">선생님 프로필 및 설정</h2>
            <p className="mt-2 text-center max-w-xs">나이스(NEIS) 연동 및 구글 드라이브 동기화 설정 기능이 준비 중입니다.</p>
            <button 
              onClick={handleLogout}
              className="mt-10 md:hidden bg-red-50 text-red-600 px-6 py-3 rounded-xl font-bold border border-red-100"
            >
              로그아웃
            </button>
          </div>
        );
      default:
        return <Dashboard receipts={receipts} />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen md:pl-64 flex flex-col antialiased">
      <Navigation currentView={currentView} setView={setCurrentView} onLogout={handleLogout} />
      <main className="flex-1 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto min-h-screen">
          {renderView()}
        </div>
      </main>
      
      {currentView !== ViewType.SCAN && (
        <button 
          onClick={() => setCurrentView(ViewType.SCAN)}
          className="md:hidden fixed bottom-24 right-6 w-16 h-16 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-indigo-700 active:scale-95 transition-all z-40 border-4 border-white"
        >
          <i className="fas fa-camera text-2xl"></i>
        </button>
      )}
    </div>
  );
};

export default App;
