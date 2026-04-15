/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { randomInt, randomColor, sleep } from '../../lib/utils';

interface SpinStudentEngineProps {
  targetStudent: number | null;
  totalStudents: number;
}

export const SpinStudentEngine: React.FC<SpinStudentEngineProps> = ({ targetStudent, totalStudents }) => {
  const [displayS, setDisplayS] = useState<string | number>('...');
  const [visualState, setVisualState] = useState('');

  useEffect(() => {
    let isActive = true;
    const runAnimation = async () => {
      const duration = 3800;
      const startTime = Date.now();
      let delay = 30;

      while (Date.now() - startTime < duration - 200 && isActive) {
        setDisplayS(randomInt(1, totalStudents));
        setVisualState(randomColor() + ' scale-110');
        await sleep(delay);

        const elapsed = Date.now() - startTime;
        if (elapsed > 1500) delay = 80;
        if (elapsed > 2500) delay = 150;
        setVisualState(randomColor() + ' scale-100');
      }

      if (isActive) {
        setDisplayS(targetStudent || '?');
        setVisualState('text-white scale-125 transition-all duration-300');
      }
    };
    runAnimation();
    return () => { isActive = false; };
  }, [targetStudent, totalStudents]);

  return (
    <div className={`text-center transition-all duration-100 flex flex-col items-center justify-center w-full h-full ${visualState}`}>
      <div className="text-4xl md:text-6xl text-slate-400 mb-8 tracking-widest uppercase font-semibold">Đang tìm người trả lời...</div>
      <div className="text-[150px] md:text-[280px] lg:text-[350px] font-black leading-none mb-8">{displayS}</div>
    </div>
  );
};
