
import React, { useState } from 'react';
import { ReceiptData } from '../types';

interface HistoryProps {
  receipts: ReceiptData[];
  onDelete: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ receipts, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredReceipts = receipts.filter(r => 
    r.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.mainCategory.includes(searchTerm) ||
    r.subCategory.includes(searchTerm)
  );

  const totalSum = filteredReceipts.reduce((sum, r) => sum + r.totalAmount, 0);

  const handleExport = () => {
    const headers = ['날짜', '대항목', '소항목', '산출내역', '금액', '상호명'];
    const rows = receipts.map(r => [
      r.date, 
      r.mainCategory, 
      r.subCategory, 
      r.calculationDetails, 
      r.totalAmount, 
      r.merchantName
    ]);
    const csvContent = "\uFEFF" + headers.join(',') + "\n"
      + rows.map(e => e.join(",")).join("\n");
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `교사행정지출내역_${new Date().toLocaleDateString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto mb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">지출 내역 상세 관리</h2>
          <p className="text-gray-500 mt-1">행정 보고를 위한 상세 항목 및 산출 내역을 확인하세요.</p>
        </div>
        <button 
          onClick={handleExport}
          className="bg-indigo-600 px-6 py-3 rounded-xl font-bold text-white hover:bg-indigo-700 shadow-md transition-all flex items-center justify-center gap-2"
        >
          <i className="fas fa-file-excel"></i>
          Excel 보고서 생성
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <div className="relative">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input 
              type="text" 
              placeholder="대항목, 소항목 또는 상호명으로 검색..." 
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[1000px]">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-[11px] font-bold uppercase tracking-wider">
                <th className="px-6 py-5">대항목</th>
                <th className="px-6 py-5">소항목</th>
                <th className="px-6 py-5 w-1/3">산출내역</th>
                <th className="px-6 py-5">금액</th>
                <th className="px-6 py-5">증빙자료</th>
                <th className="px-6 py-5 text-center">비율</th>
                <th className="px-6 py-5 text-center">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredReceipts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-24 text-center text-gray-400">
                    <div className="flex flex-col items-center">
                      <i className="fas fa-folder-open text-4xl mb-4 opacity-20"></i>
                      <p>등록된 지출 내역이 없습니다.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredReceipts.map((receipt) => {
                  const ratio = totalSum > 0 ? ((receipt.totalAmount / totalSum) * 100).toFixed(1) : '0';
                  return (
                    <tr key={receipt.id} className="hover:bg-gray-50/80 transition-colors group">
                      <td className="px-6 py-5">
                        <span className="font-bold text-gray-900 text-sm">{receipt.mainCategory}</span>
                        <div className="text-[10px] text-gray-400 mt-0.5">{receipt.date}</div>
                      </td>
                      <td className="px-6 py-5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-gray-100 text-gray-600">
                          {receipt.subCategory}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <div className="text-xs text-gray-600 leading-relaxed bg-blue-50/50 p-2 rounded-lg border border-blue-100/50">
                          {receipt.calculationDetails}
                        </div>
                      </td>
                      <td className="px-6 py-5 font-bold text-gray-900 text-sm">
                        {receipt.totalAmount.toLocaleString()}원
                      </td>
                      <td className="px-6 py-5">
                        <a 
                          href={receipt.imageUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="w-10 h-10 rounded-lg overflow-hidden border border-gray-200 flex items-center justify-center hover:ring-2 hover:ring-indigo-400 transition-all block group"
                        >
                          <img src={receipt.imageUrl} alt="Proof" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                        </a>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-xs font-bold text-indigo-600">{ratio}%</span>
                          <div className="w-12 h-1 bg-gray-100 rounded-full mt-1 overflow-hidden">
                            <div 
                              className="h-full bg-indigo-500 rounded-full" 
                              style={{ width: `${ratio}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={() => onDelete(receipt.id)}
                            className="w-8 h-8 flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                            title="삭제"
                          >
                            <i className="fas fa-trash-alt text-sm"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        {filteredReceipts.length > 0 && (
          <div className="bg-gray-50 px-6 py-4 flex justify-between items-center border-t border-gray-100">
            <span className="text-sm font-bold text-gray-500">합계</span>
            <span className="text-xl font-black text-indigo-700">{totalSum.toLocaleString()}원</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
