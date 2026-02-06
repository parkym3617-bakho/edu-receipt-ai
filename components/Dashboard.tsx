
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { ReceiptData } from '../types';

interface DashboardProps {
  receipts: ReceiptData[];
}

const Dashboard: React.FC<DashboardProps> = ({ receipts }) => {
  const totalAmount = receipts.reduce((sum, r) => sum + r.totalAmount, 0);
  
  // Data for Category Pie Chart using mainCategory
  const categoryData = receipts.reduce((acc: any[], receipt) => {
    const existing = acc.find(item => item.name === receipt.mainCategory);
    if (existing) {
      existing.value += receipt.totalAmount;
    } else {
      acc.push({ name: receipt.mainCategory, value: receipt.totalAmount });
    }
    return acc;
  }, []).sort((a, b) => b.value - a.value);

  const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#6b7280'];

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto mb-20 md:mb-0">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">선생님, 안녕하세요! 👋</h2>
        <p className="text-gray-500 mt-2">행정 업무 간편화 시스템 EduReceipt입니다.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">누적 집행 금액</span>
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
              <i className="fas fa-krw"></i>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{totalAmount.toLocaleString()}원</div>
          <div className="mt-4 flex items-center text-sm text-indigo-600 font-medium">
            <span>예산 대비 안정적 집행 중</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">처리 완료 건수</span>
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <i className="fas fa-check-circle"></i>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{receipts.length}건</div>
          <div className="mt-4 flex items-center text-sm text-emerald-600">
            <span>모든 영수증이 분류되었습니다</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">최다 집행 항목</span>
            <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
              <i className="fas fa-star"></i>
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 truncate">
            {categoryData.length > 0 ? categoryData[0].name : '-'}
          </div>
          <div className="mt-4 flex items-center text-sm text-gray-400">
            <span>비중: {categoryData.length > 0 ? ((categoryData[0].value / totalAmount) * 100).toFixed(1) : 0}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">대항목별 지출 비율</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `${value.toLocaleString()}원`}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', padding: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 space-y-3">
            {categoryData.slice(0, 4).map((item, index) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-600">
                  <span className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                  <span className="font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-gray-900">{((item.value / totalAmount) * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <h3 className="text-lg font-bold text-gray-800 mb-6">최근 행정 처리 내역</h3>
          <div className="space-y-4">
            {receipts.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <i className="fas fa-receipt text-5xl mb-4 opacity-10"></i>
                <p>표시할 내역이 없습니다.</p>
              </div>
            ) : (
              receipts.slice(0, 5).map((receipt) => (
                <div key={receipt.id} className="flex items-center p-4 hover:bg-gray-50 rounded-xl transition-all border border-transparent hover:border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400 mr-4 shrink-0 overflow-hidden">
                    <img src={receipt.imageUrl} className="w-full h-full object-cover opacity-50" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-gray-900 truncate">{receipt.subCategory}</h4>
                    <p className="text-[11px] text-gray-500 flex items-center mt-1">
                      <span className="font-semibold text-indigo-600 mr-2">{receipt.mainCategory}</span>
                      <i className="fas fa-clock mr-1"></i> {receipt.date}
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-sm font-bold text-gray-900">{receipt.totalAmount.toLocaleString()}원</div>
                    <div className="text-[10px] text-gray-400 mt-1 truncate max-w-[80px]">
                      {receipt.merchantName}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
