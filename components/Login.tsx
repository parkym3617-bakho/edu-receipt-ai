
import React from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl shadow-indigo-100 p-10 border border-gray-100 flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg rotate-3 hover:rotate-0 transition-transform duration-300">
          <i className="fas fa-school text-4xl"></i>
        </div>
        
        <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-3">EduReceipt AI</h1>
        <p className="text-gray-500 mb-10 leading-relaxed">
          선생님의 소중한 시간을 행정 업무가 아닌<br />
          아이들에게 집중할 수 있도록 도와드립니다.
        </p>

        <div className="space-y-4 w-full">
          <button
            onClick={onLogin}
            className="w-full flex items-center justify-center gap-4 bg-white border-2 border-gray-100 py-4 px-6 rounded-2xl hover:bg-gray-50 hover:border-indigo-100 transition-all group active:scale-[0.98]"
          >
            <img 
              src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" 
              alt="Google Logo" 
              className="w-6 h-6"
            />
            <span className="text-gray-700 font-bold">Google 아이디로 로그인</span>
          </button>
          
          <div className="pt-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs text-gray-400 justify-center">
              <i className="fas fa-shield-alt"></i>
              <span>구글 클라우드 및 드라이브 보안 연동</span>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-4 w-full opacity-60">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 mb-2">
              <i className="fas fa-magic text-xs"></i>
            </div>
            <span className="text-[10px] font-bold text-gray-400">AI 자동분류</span>
          </div>
          <div className="flex flex-col items-center border-x border-gray-100">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-2">
              <i className="fab fa-google-drive text-xs"></i>
            </div>
            <span className="text-[10px] font-bold text-gray-400">드라이브 저장</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-2">
              <i className="fas fa-file-excel text-xs"></i>
            </div>
            <span className="text-[10px] font-bold text-gray-400">엑셀 보고서</span>
          </div>
        </div>
      </div>
      
      <p className="mt-8 text-sm text-gray-400 font-medium">
        © 2024 EduReceipt AI - 스마트 교사 행정 지원 시스템
      </p>
    </div>
  );
};

export default Login;
