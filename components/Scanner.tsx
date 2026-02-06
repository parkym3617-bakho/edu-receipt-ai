
import React, { useState, useRef } from 'react';
import { analyzeReceipt } from '../services/geminiService';
import { ReceiptData } from '../types';

interface ScannerProps {
  onProcessed: (data: ReceiptData) => void;
}

const Scanner: React.FC<ScannerProps> = ({ onProcessed }) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isPdf, setIsPdf] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      
      if (selectedFile.type === 'application/pdf') {
        setIsPdf(true);
        // For PDF, we don't show a full preview as an image easily, so we set a flag
        setPreview(null);
      } else {
        setIsPdf(false);
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(selectedFile);
      }
      setError(null);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;

    setIsLoading(true);
    setError(null);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = (reader.result as string).split(',')[1];
        const result = await analyzeReceipt(base64String, file.type);
        
        const newReceipt: ReceiptData = {
          id: Math.random().toString(36).substr(2, 9),
          ...result,
          // If PDF, use a generic icon or the file name as a placeholder URL
          imageUrl: isPdf ? 'https://cdn-icons-png.flaticon.com/512/337/337946.png' : (reader.result as string),
          processedAt: new Date().toISOString(),
        };
        onProcessed(newReceipt);
        setFile(null);
        setPreview(null);
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      console.error(err);
      setError("파일을 분석하는 중 오류가 발생했습니다. 선명한 사진이나 텍스트가 포함된 PDF를 업로드해 주세요.");
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-2xl mx-auto mb-20">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">영수증 및 문서 스캔</h2>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        {!file ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-200 rounded-2xl py-16 px-4 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition-all group"
          >
            <div className="w-16 h-16 bg-gray-50 group-hover:bg-white rounded-full flex items-center justify-center text-gray-400 group-hover:text-indigo-600 mb-4 transition-colors">
              <i className="fas fa-file-upload text-2xl"></i>
            </div>
            <p className="text-gray-900 font-semibold mb-1">사진을 찍거나 PDF 파일을 업로드하세요</p>
            <p className="text-gray-500 text-sm">PNG, JPG, PDF 형식 (최대 10MB)</p>
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              accept="image/*,application/pdf"
              onChange={handleFileChange}
            />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 p-10 flex flex-col items-center justify-center">
              {isPdf ? (
                <div className="text-center">
                  <i className="fas fa-file-pdf text-7xl text-red-500 mb-4"></i>
                  <p className="text-gray-900 font-bold">{file.name}</p>
                  <p className="text-gray-500 text-xs">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              ) : (
                <img src={preview || ''} alt="Receipt preview" className="w-full h-auto max-h-[500px] object-contain" />
              )}
              <button 
                onClick={() => {setPreview(null); setFile(null); setIsPdf(false);}}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-black/70 transition-colors"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            {error && (
              <div className="p-4 bg-red-50 text-red-600 text-sm rounded-xl flex items-start">
                <i className="fas fa-exclamation-circle mt-0.5 mr-3"></i>
                <span>{error}</span>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-3 ${
                isLoading 
                  ? 'bg-indigo-300 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95'
              }`}
            >
              {isLoading ? (
                <>
                  <i className="fas fa-circle-notch fa-spin"></i>
                  <span>AI가 분석 중...</span>
                </>
              ) : (
                <>
                  <i className="fas fa-magic"></i>
                  <span>AI 분석 시작</span>
                </>
              )}
            </button>
          </div>
        )}

        <div className="mt-8 p-4 bg-blue-50 rounded-xl">
          <h4 className="text-blue-800 text-sm font-bold mb-2 flex items-center">
            <i className="fas fa-info-circle mr-2"></i>
            지원 형식 안내
          </h4>
          <ul className="text-blue-700 text-xs space-y-1.5 list-disc list-inside opacity-80 leading-relaxed">
            <li>일반 카드 영수증(사진)은 물론, 전자 영수증 PDF도 지원합니다.</li>
            <li>PDF의 경우 텍스트 레이어가 포함되어 있으면 훨씬 정확합니다.</li>
            <li>강사료 청구서, 수당 지급 대장 등 문서 파일도 분석이 가능합니다.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Scanner;
