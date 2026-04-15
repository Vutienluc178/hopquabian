/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { IconX, IconList, IconDownload, IconTrash } from '../Icons';
import { SessionResult } from '../../types';
import { BACKGROUND_IMAGES } from '../../constants';
import { MathText } from '../MathText';

interface SummaryProps {
  show: boolean;
  results: SessionResult[];
  onClose: () => void;
  onExport: () => void;
  onClear: () => void;
}

export const Summary: React.FC<SummaryProps> = ({ show, results, onClose, onExport, onClear }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 lg:p-8 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <button 
        onClick={onClose} 
        className="absolute top-4 right-4 lg:top-8 lg:right-8 p-4 bg-slate-800/50 hover:bg-slate-700 rounded-full text-white/50 hover:text-white transition-colors z-50"
      >
        <IconX />
      </button>

      <div className="flex flex-col items-center w-full max-w-[1200px]">
        <div id="summary-capture" className="bg-slate-900 border-4 border-slate-700 rounded-3xl w-full relative overflow-hidden flex flex-col" style={{ aspectRatio: '16/9' }}>
          <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url('${BACKGROUND_IMAGES[0]}')` }}></div>
          
          <div className="relative z-10 flex flex-col h-full p-8 md:p-10">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 mb-8 text-center uppercase tracking-wider">
              🏆 Bảng Vàng Tổng Kết 🏆
            </h2>
            
            <div id="summary-scroll" className="flex-1 overflow-y-auto custom-scroll pr-4 pb-4 h-full content-start">
               {results.length === 0 ? (
                  <div className="text-center text-slate-400 text-2xl mt-20 italic">Chưa có dữ liệu nào được ghi nhận.</div>
               ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                    {results.map(res => (
                      <div key={res.id} className={`flex items-center gap-4 p-4 lg:p-6 rounded-2xl border-2 shadow-lg backdrop-blur-sm ${res.type === 'reward' ? 'bg-green-900/20 border-green-500/30 shadow-green-500/10' : 'bg-red-900/20 border-red-500/30 shadow-red-500/10'}`}>
                         <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-slate-800 flex items-center justify-center text-4xl lg:text-5xl shrink-0 border border-slate-700 shadow-inner">
                            {res.icon}
                         </div>
                         <div className="flex flex-col">
                            <span className="text-xl lg:text-3xl font-black text-white">Học sinh {res.student}</span>
                            <span className={`text-base lg:text-xl font-bold mt-1 ${res.type === 'reward' ? 'text-yellow-400' : 'text-red-400'}`}>
                              <MathText text={res.gift} />
                            </span>
                         </div>
                      </div>
                    ))}
                  </div>
               )}
            </div>
            <div className="mt-4 text-right text-slate-500 text-sm font-semibold opacity-50">
               Tạo bởi: Vòng Quay Học Tập Tích Cực
            </div>
          </div>
        </div>
        
        <div className="flex gap-4 mt-6">
          <button 
            onClick={onExport} 
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-full font-bold text-xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center gap-2 hover:scale-105"
          >
            <IconDownload /> Xuất Ảnh (Lưu lại)
          </button>
          <button 
            onClick={onClear} 
            className="px-6 py-4 bg-slate-800 hover:bg-red-900/80 border border-slate-700 text-slate-300 hover:text-red-300 rounded-full font-bold text-lg transition-all flex items-center gap-2"
          >
            <IconTrash /> Xóa danh sách
          </button>
        </div>
      </div>
    </div>
  );
};
