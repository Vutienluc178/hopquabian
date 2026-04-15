/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { IconX } from '../Icons';
import { REWARD_BOXES, PENALTY_BOXES } from '../../constants';
import { GiftModalState, AppSettings } from '../../types';
import { MathText } from '../MathText';

interface GiftModalProps {
  state: GiftModalState;
  settings: AppSettings;
  onClose: () => void;
  onOpenSpecific: (index: number) => void;
  onSpin: () => void;
}

export const GiftModal: React.FC<GiftModalProps> = ({ state, settings, onClose, onOpenSpecific, onSpin }) => {
  if (!state.show) return null;

  const BOXES_LIST = state.selectedBoxes;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <button 
        onClick={onClose} 
        className="absolute top-4 right-4 lg:top-8 lg:right-8 p-4 bg-slate-800/50 hover:bg-slate-700 rounded-full text-white/50 hover:text-white transition-colors z-50"
      >
        <IconX />
      </button>

      <div className="flex flex-col items-center justify-center w-full max-w-6xl h-full relative">
        <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text lg:mb-2 animate-pulse drop-shadow-lg text-center uppercase tracking-wider ${state.type === 'reward' ? 'bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-600' : 'bg-gradient-to-r from-red-600 via-stone-700 to-black'}`}>
          {state.type === 'reward' ? '🏰 Kho Báu Hoàng Gia 🏰' : '🐉 Thử Thách Hiểm Nguy 🐉'}
        </h2>
        
        {state.status === 'menu' && (
          <p className={`text-xl mb-6 drop-shadow-md font-medium text-center px-4 ${state.type === 'reward' ? 'text-yellow-200' : 'text-red-200'}`}>
            Chọn một biểu tượng để khám phá vận may của bạn, hỡi những nhà thông thái trẻ!
          </p>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-12 w-full max-w-6xl px-4 mt-8 lg:mt-12">
          {BOXES_LIST.map((box, idx) => {
            const isSpinningActive = state.status === 'spinning' && state.activeIndex === idx;
            const isOpening = state.status === 'opening' && state.revealedBoxIndex === idx;
            const isWinner = state.status === 'revealed' && state.revealedBoxIndex === idx;
            const isLoser = state.status === 'revealed' && state.revealedBoxIndex !== idx;
            const isIdle = state.status === 'menu';
            
            const displayIcon = isWinner ? state.finalGift?.icon : box.icon;
            const displayText = isWinner ? state.finalGift?.text : box.name;
            const displayColor = isWinner ? state.finalGift?.color : box.color;

            let boxClasses = `flex flex-col items-center justify-center p-6 lg:p-12 rounded-[3rem] lg:rounded-[4rem] transition-all duration-500 border-[8px] lg:border-[12px] relative overflow-hidden z-10 w-full `;

            if (isIdle) {
              boxClasses += `bg-gradient-to-br ${box.color} border-white/30 animate-float-box shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:shadow-[0_0_80px_rgba(255,255,255,0.5)] cursor-pointer hover:scale-110 hover:rotate-3`;
            } else if (isSpinningActive) {
              boxClasses += `bg-white shadow-[0_0_100px_rgba(255,255,255,1)] scale-110 z-20 cursor-default border-yellow-400`;
            } else if (isOpening) {
              boxClasses += `bg-gradient-to-br ${box.color} border-yellow-400 shadow-[0_0_120px_rgba(250,204,21,1)] animate-intense-shake scale-110 z-30 cursor-default`;
            } else if (isWinner) {
              boxClasses += `bg-gradient-to-br ${displayColor} shadow-[0_0_150px_rgba(255,215,0,1)] animate-bounce scale-110 z-30 cursor-default border-yellow-400`;
            } else if (isLoser) {
              boxClasses += `bg-slate-900/90 border-slate-800 opacity-20 grayscale scale-90 z-0 cursor-default`;
            } else {
              boxClasses += `bg-gradient-to-br ${box.color} border-white/10 opacity-70 cursor-default`;
            }

            return (
              <div key={box.id} className="relative group w-full">
                {isIdle && (
                  <>
                    <div className={`absolute inset-0 bg-white/10 rounded-[3rem] lg:rounded-[4rem] blur-3xl transition-all duration-500 group-hover:bg-white/30 group-hover:scale-110 z-0`}></div>
                    <div className="absolute -top-6 -left-6 text-6xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-bounce">✨</div>
                    <div className="absolute -bottom-6 -right-6 text-6xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-bounce delay-100">✨</div>
                  </>
                )}
                
                <button 
                  onClick={() => onOpenSpecific(idx)} 
                  disabled={state.status !== 'menu'} 
                  className={boxClasses} 
                  style={{ minHeight: 'clamp(300px, 50vh, 500px)' }}
                >
                  {/* Decorative corner elements for royal look */}
                  <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-white/40 rounded-tl-2xl"></div>
                  <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-white/40 rounded-tr-2xl"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-white/40 rounded-bl-2xl"></div>
                  <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-white/40 rounded-br-2xl"></div>

                  <span className={`text-[120px] md:text-[150px] lg:text-[200px] leading-none mb-6 lg:mb-10 relative z-10 transition-transform duration-500 ${isWinner ? 'drop-shadow-[0_0_50px_rgba(255,255,255,0.8)] animate-pulse scale-125' : 'drop-shadow-2xl group-hover:scale-110'}`}>{displayIcon}</span>
                  <span className={`text-center font-black text-2xl md:text-3xl lg:text-5xl px-2 leading-tight relative z-10 tracking-tight ${isSpinningActive ? 'text-slate-900' : 'text-white'} drop-shadow-md uppercase`}>{displayText}</span>
                </button>
              </div>
            )
          })}
        </div>

        <div className="mt-8 lg:mt-10 h-24 flex flex-col items-center justify-center relative w-full">
          {(state.status === 'menu' || state.status === 'revealed') && (
            <button 
              onClick={onSpin} 
              className={`px-12 py-4 lg:py-5 bg-gradient-to-r hover:scale-110 transition-all border-4 border-white/20 z-20 rounded-[2rem] font-black text-2xl lg:text-3xl text-white uppercase tracking-widest ${state.type === 'reward' ? 'from-yellow-600 to-amber-800 hover:from-yellow-500 hover:to-amber-700 shadow-[0_0_30px_rgba(251,191,36,0.5)] hover:shadow-[0_0_50px_rgba(251,191,36,0.8)]' : 'from-slate-800 to-black hover:from-slate-700 hover:to-stone-900 shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_50px_rgba(0,0,0,0.8)]'}`}
            >
              {state.status === 'revealed' ? 'Quay Lại' : 'Thử Thách Vận May'}
            </button>
          )}
          
          {state.status === 'revealed' && state.finalGift && (
            <div className={`absolute top-1/2 -translate-y-1/2 bg-slate-900/90 border-2 px-8 py-3 rounded-full text-center text-xl lg:text-3xl font-bold animate-in slide-in-from-bottom-8 whitespace-nowrap z-10 mt-16 lg:mt-20 ${state.type === 'reward' ? 'border-yellow-500/50 text-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.3)]' : 'border-red-500/50 text-red-400 shadow-[0_0_30px_rgba(239,68,68,0.3)]'}`}>
              Kết quả: <span className="text-white ml-2"><MathText text={state.finalGift.text} /></span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
