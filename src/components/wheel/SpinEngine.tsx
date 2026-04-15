/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { randomInt, randomColor, sleep } from '../../lib/utils';
import { SpinResult } from '../../types';

interface SpinEngineProps {
  target: SpinResult;
  mode: string;
  totalStudents: number;
  totalQuestions: number;
}

export const SpinEngine: React.FC<SpinEngineProps> = ({ target, mode, totalStudents, totalQuestions }) => {
  const [displayData, setDisplayData] = useState({ s: '...' as string | number, q: '...' as string | number });
  const [visualState, setVisualState] = useState('');
  const actualModeRef = useRef(mode);

  useEffect(() => {
    if (mode === 'random') {
      const modes = ['wheel', 'flash', 'slot', 'reveal', 'pulse', 'colorful', 'fakeout'];
      actualModeRef.current = modes[Math.floor(Math.random() * modes.length)];
    } else {
      actualModeRef.current = mode;
    }
  }, [mode]);

  useEffect(() => {
    let isActive = true;
    const currentMode = actualModeRef.current;
    
    const runAnimation = async () => {
      const duration = 3800;
      const startTime = Date.now();

      if (currentMode === 'fakeout') {
        let delay = 20;
        let hasPaused = false;
        while (Date.now() - startTime < duration - 200 && isActive) {
          const elapsed = Date.now() - startTime;
          if (elapsed > 2000 && !hasPaused) {
            hasPaused = true;
            setDisplayData({ s: randomInt(1, totalStudents), q: randomInt(1, totalQuestions) });
            setVisualState('text-green-400 scale-[1.8] drop-shadow-[0_0_50px_rgba(74,222,128,0.8)]');
            await sleep(500);
            delay = 10;
          } else {
            setDisplayData({ s: randomInt(1, totalStudents), q: randomInt(1, totalQuestions) });
            setVisualState(randomColor() + ' scale-110');
            await sleep(delay);
            if (hasPaused) { delay += 12; } else { delay += 3; }
          }
        }
      } else if (currentMode === 'flash') {
        let delay = 20;
        while (Date.now() - startTime < duration - 200 && isActive) {
          setDisplayData({ s: randomInt(1, totalStudents), q: randomInt(1, totalQuestions) });
          setVisualState(randomColor() + ' scale-110');
          await sleep(delay);
          const elapsed = Date.now() - startTime;
          if (elapsed > 1000) delay = 50;
          if (elapsed > 2000) delay = 100;
          if (elapsed > 3000) delay = 300;
          setVisualState(randomColor() + ' scale-100');
        }
      } else if (currentMode === 'colorful') {
        let delay = 80;
        while (Date.now() - startTime < duration - 200 && isActive) {
          setDisplayData({ s: randomInt(1, totalStudents), q: randomInt(1, totalQuestions) });
          setVisualState(`style-bg-hue rotate-${Math.random() > 0.5 ? '3' : '-3'}`);
          await sleep(delay);
        }
      } else if (currentMode === 'pulse') {
        let delay = 400;
        setVisualState('text-red-500 scale-150 blur-sm');
        while (Date.now() - startTime < duration - 500 && isActive) {
          setDisplayData({ s: randomInt(1, totalStudents), q: randomInt(1, totalQuestions) });
          setVisualState('text-red-500 scale-[2] blur-md opacity-50');
          await sleep(delay / 2);
          if (!isActive) break;
          setVisualState('text-red-500 scale-110 blur-sm opacity-100');
          await sleep(delay / 2);
          delay = Math.max(100, delay - 80);
        }
      } else if (currentMode === 'reveal') {
        setVisualState('glitch-text text-white');
        while (Date.now() - startTime < duration - 300 && isActive) {
          const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
          let rs = '', rq = '';
          for (let i = 0; i < 3; i++) rs += chars.charAt(Math.floor(Math.random() * chars.length));
          for (let i = 0; i < 2; i++) rq += chars.charAt(Math.floor(Math.random() * chars.length));
          setDisplayData({ s: rs, q: rq });
          await sleep(50);
        }
      } else if (currentMode === 'wheel') {
        setVisualState('wheel-mode');
        let delay = 30;
        while (Date.now() - startTime < duration - 500 && isActive) {
          setDisplayData({ s: randomInt(1, totalStudents), q: randomInt(1, totalQuestions) });
          await sleep(delay); delay += 5;
        }
      } else if (currentMode === 'slot') {
        let delay = 40;
        while (Date.now() - startTime < duration - 200 && isActive) {
          setDisplayData({ s: randomInt(1, totalStudents), q: randomInt(1, totalQuestions) });
          await sleep(delay);
        }
      }

      if (isActive) {
        setDisplayData({ s: target.student || '?', q: target.question || '?' });
        setVisualState('text-white scale-125 transition-all duration-300');
      }
    };
    runAnimation();
    return () => { isActive = false; };
  }, [target, totalStudents, totalQuestions]);

  const activeMode = actualModeRef.current;

  if (activeMode === 'wheel') {
    return (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        <div className="absolute w-[1500px] h-[1500px] rounded-full opacity-30 blur-xl animate-spin-slow" style={{ background: 'conic-gradient(from 0deg, #3b82f6, #8b5cf6, #ec4899, #eab308, #22c55e, #3b82f6)' }}></div>
        <div className="z-10 text-center bg-slate-900/80 p-12 md:p-20 rounded-full shadow-2xl backdrop-blur-sm border-4 border-blue-500/30 border-dashed animate-spin-slow" style={{ animationDuration: '4s' }}>
          <div className="animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '4s' }}>
            <h3 className="text-5xl md:text-7xl font-bold text-blue-300 mb-6">Đang Quay...</h3>
            <div className="text-[120px] md:text-[250px] leading-none font-black text-white">{displayData.s}</div>
          </div>
        </div>
      </div>
    );
  }

  if (activeMode === 'slot') {
    return (
      <div className="flex gap-8 md:gap-16 items-center justify-center text-[80px] md:text-[150px] lg:text-[200px] font-black font-mono">
        <div className="bg-slate-800 p-12 md:p-16 rounded-[2rem] border-y-8 border-blue-500 shadow-inner h-64 md:h-[350px] overflow-hidden flex items-center">
          <div className="animate-bounce text-blue-400">HS {displayData.s}</div>
        </div>
        <div className="text-slate-600 text-6xl md:text-9xl">-</div>
        <div className="bg-slate-800 p-12 md:p-16 rounded-[2rem] border-y-8 border-yellow-500 shadow-inner h-64 md:h-[350px] overflow-hidden flex items-center">
          <div className="animate-pulse text-yellow-400">CÂU {displayData.q}</div>
        </div>
      </div>
    );
  }

  if (activeMode === 'colorful') {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center transition-colors duration-100" style={{ backgroundColor: `hsl(${Math.random() * 360}, 70%, 20%)` }}>
        <h2 className={`text-[120px] md:text-[250px] lg:text-[350px] leading-none font-black drop-shadow-2xl transition-transform duration-75 ${visualState}`}>{displayData.s}</h2>
        <div className="text-6xl md:text-8xl font-bold mt-8 text-white/80">Câu hỏi: {displayData.q}</div>
      </div>
    )
  }

  return (
    <div className={`text-center transition-all duration-100 ${visualState} ${activeMode === 'reveal' ? 'matrix-bg w-full h-full flex flex-col items-center justify-center' : ''}`}>
      <div className="text-4xl md:text-6xl lg:text-7xl text-slate-400 mb-8 tracking-widest uppercase font-semibold">Đang tìm kiếm...</div>
      <div className="text-[150px] md:text-[280px] lg:text-[400px] font-black leading-none mb-8">{displayData.s}</div>
      <div className="text-6xl md:text-8xl lg:text-9xl font-bold text-slate-300">Câu <span className="opacity-80">{displayData.q}</span></div>
    </div>
  );
};
