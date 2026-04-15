/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { IconPrint, IconX } from '../Icons';
import { MathText } from '../MathText';
import { Question, PrintSettings, LessonConfig, LessonItem } from '../../types';

interface PrintPreviewProps {
  show: boolean;
  onClose: () => void;
  allQuestions: Question[];
  lessons: LessonConfig[];
  settings: PrintSettings;
  onUpdateSetting: (field: keyof PrintSettings, value: any) => void;
}

export const PrintPreview: React.FC<PrintPreviewProps> = ({
  show,
  onClose,
  allQuestions,
  lessons,
  settings,
  onUpdateSetting
}) => {
  const docCode = React.useMemo(() => Math.floor(100000 + Math.random() * 900000).toString(), []);

  React.useEffect(() => {
    if (show) {
      const typeset = () => {
        if (window.MathJax && window.MathJax.typesetPromise) {
          window.MathJax.typesetPromise().catch((err: any) => console.warn("MathJax typeset error:", err));
        }
      };

      // Initial typeset after a delay to allow components to render
      const timer = setTimeout(typeset, 500);

      // If MathJax isn't loaded yet, poll for it
      let checkInterval: NodeJS.Timeout | null = null;
      if (!window.MathJax || !window.MathJax.typesetPromise) {
        checkInterval = setInterval(() => {
          if (window.MathJax && window.MathJax.typesetPromise) {
            typeset();
            if (checkInterval) clearInterval(checkInterval);
          }
        }, 1000);
      }

      return () => {
        clearTimeout(timer);
        if (checkInterval) clearInterval(checkInterval);
      };
    }
  }, [show, settings, allQuestions]);

  if (!show) return null;

  const getStyleClasses = (style: string) => {
    switch (style) {
      case 'modern':
        return {
          header: "border-b-4 border-blue-600 pb-6 mb-8 bg-blue-50/30 p-6 rounded-b-2xl text-center",
          title: "text-4xl font-black text-blue-900 tracking-tighter uppercase mb-2",
          questionLabel: "bg-blue-600 text-white px-3 py-1 rounded-md mr-2 text-sm font-bold inline-block transform -rotate-2",
          sectionTitle: "text-blue-800 border-l-8 border-blue-600 pl-4 font-black uppercase tracking-widest text-lg mb-6",
          accentColor: "text-blue-700"
        };
      case 'aesthetic':
        return {
          header: "border-b-2 border-rose-200 pb-10 mb-12 relative text-center after:content-[''] after:absolute after:bottom-[-6px] after:left-1/2 after:-translate-x-1/2 after:w-32 after:h-1.5 after:bg-rose-300 after:rounded-full",
          title: "text-4xl font-serif italic text-rose-900 tracking-wide mb-2",
          questionLabel: "bg-rose-50 text-rose-700 px-4 py-1 rounded-full border-2 border-rose-200 mr-2 text-sm font-bold shadow-sm",
          sectionTitle: "text-rose-800 font-serif italic text-2xl border-b-2 border-rose-100 pb-2 mb-8 text-center w-full",
          accentColor: "text-rose-500"
        };
      case 'sophisticated':
        return {
          header: "border-y-2 border-slate-900 py-10 mb-16 flex flex-col items-center text-center",
          title: "text-5xl font-extralight tracking-[0.4em] text-slate-900 uppercase mb-4",
          questionLabel: "border-b-2 border-slate-900 mr-4 font-black text-xl italic",
          sectionTitle: "text-slate-900 font-light tracking-[0.3em] uppercase border-b border-slate-300 pb-3 mb-10 text-center w-full",
          accentColor: "text-slate-400"
        };
      case 'cute':
        return {
          header: "bg-pink-50 border-4 border-dashed border-pink-200 p-8 rounded-[3rem] mb-10 text-center relative overflow-hidden before:content-['🌸'] before:absolute before:top-2 before:left-2 before:text-2xl after:content-['⭐'] after:absolute after:bottom-2 after:right-2 after:text-2xl",
          title: "text-4xl font-black text-pink-500 tracking-wide mb-2 drop-shadow-sm",
          questionLabel: "bg-pink-400 text-white px-4 py-1 rounded-full mr-2 text-sm font-bold inline-block shadow-md",
          sectionTitle: "text-pink-600 font-black text-xl bg-pink-100 py-2 px-6 rounded-full inline-block mb-8",
          accentColor: "text-pink-400"
        };
      case 'creative':
        return {
          header: "bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 p-10 mb-12 rounded-br-[100px] shadow-lg text-center",
          title: "text-5xl font-black text-white uppercase italic tracking-tighter mb-2",
          questionLabel: "bg-black text-yellow-400 px-3 py-1 font-mono text-lg mr-2 inline-block skew-x-[-10deg]",
          sectionTitle: "text-orange-600 font-black text-2xl border-b-4 border-yellow-400 pb-2 mb-8 uppercase",
          accentColor: "text-orange-500"
        };
      case 'minimalist':
        return {
          header: "mb-20 pt-10 text-left",
          title: "text-6xl font-thin text-black tracking-tighter mb-4",
          questionLabel: "text-black font-bold text-xs uppercase tracking-[0.3em] block mb-2",
          sectionTitle: "text-black font-bold text-sm uppercase tracking-[0.5em] border-t border-black pt-4 mb-12",
          accentColor: "text-gray-300"
        };
      case 'classic':
        return {
          header: "border-[10px] border-double border-slate-800 p-8 mb-12 text-center",
          title: "text-4xl font-serif font-bold text-slate-900 uppercase tracking-[0.2em] mb-2",
          questionLabel: "font-serif font-bold italic text-lg mr-2",
          sectionTitle: "text-slate-900 font-serif font-bold text-2xl border-y-2 border-slate-900 py-2 mb-10 text-center",
          accentColor: "text-slate-600"
        };
      case 'vintage':
        return {
          header: "bg-[#f4ecd8] border-2 border-[#d4c5a1] p-10 mb-12 shadow-inner text-center relative",
          title: "text-4xl font-serif text-[#5d4037] uppercase tracking-widest mb-2",
          questionLabel: "text-[#795548] font-bold border-b border-[#795548] mr-2",
          sectionTitle: "text-[#5d4037] font-serif text-xl border-b-2 border-double border-[#d4c5a1] pb-2 mb-10 text-center",
          accentColor: "text-[#a1887f]"
        };
      case 'nature':
        return {
          header: "border-b-8 border-emerald-600 pb-8 mb-12 flex flex-col items-center text-center",
          title: "text-4xl font-bold text-emerald-900 tracking-tight mb-2",
          questionLabel: "bg-emerald-100 text-emerald-800 px-3 py-1 rounded-lg border border-emerald-200 mr-2 text-sm font-bold",
          sectionTitle: "text-emerald-800 font-bold text-2xl flex items-center gap-3 before:content-['🌿'] after:content-['🌿'] mb-10",
          accentColor: "text-emerald-500"
        };
      case 'royal':
        return {
          header: "bg-indigo-900 p-12 mb-16 border-b-8 border-amber-400 text-center shadow-2xl",
          title: "text-5xl font-serif font-bold text-amber-400 tracking-[0.1em] uppercase mb-2",
          questionLabel: "text-amber-500 font-bold text-xl mr-2 drop-shadow-sm",
          sectionTitle: "text-amber-600 font-serif font-bold text-3xl border-b-4 border-amber-400 pb-4 mb-12 text-center",
          accentColor: "text-indigo-300"
        };
      default:
        return {
          header: "text-center mb-6 border-b-[3px] border-black pb-4",
          title: "text-2xl font-bold uppercase mb-4 tracking-widest mt-2",
          questionLabel: "font-bold",
          sectionTitle: "text-[13pt] font-bold mb-4 uppercase border-l-4 border-black pl-2",
          accentColor: ""
        };
    }
  };

  const styles = getStyleClasses(settings.style);

  const processContent = (text: string) => {
    if (!text) return '';
    let processed = text;
    
    // Handle \\ for new lines
    processed = processed.split('\\\\').join('\n');

    // Handle fillInBlanks for math formulas
    if (settings.fillInBlanks) {
      // Replace $...$ and $$...$$ with dots
      processed = processed.replace(/\$\$[\s\S]*?\$\$/g, ' .................... ');
      processed = processed.replace(/\$[^$]*?\$/g, ' .......... ');
      // Also handle \( \) and \[ \]
      processed = processed.replace(/\\\[[\s\S]*?\\\]/g, ' .................... ');
      processed = processed.replace(/\\\([\s\S]*?\\\)/g, ' .......... ');
    }
    
    return processed;
  };

  const LessonItemRenderer: React.FC<{ item: LessonItem, index: number }> = ({ item, index }) => {
    const content = processContent(item.content);
    const solution = processContent(item.solution || '');

    switch (item.type) {
      case 'ND':
        return (
          <div className="mb-8 p-4 bg-slate-50 border-l-4 border-slate-800 rounded-r-lg print-break-inside-avoid">
            <div className="text-[10pt] font-black text-slate-400 uppercase mb-2">Kiến thức trọng tâm</div>
            <div className="text-[11pt] leading-relaxed whitespace-pre-line">
              <MathText text={content} />
            </div>
          </div>
        );
      case 'VD':
        return (
          <div className="mb-8 print-break-inside-avoid">
            <div className="flex items-start gap-2 mb-2">
              <span className={styles.questionLabel}>Ví dụ {index}:</span>
              <div className="flex-1 font-medium leading-relaxed whitespace-pre-line">
                <MathText text={content} />
              </div>
            </div>
            {settings.showSolutions && solution && (
              <div className="ml-8 p-3 bg-slate-50 border-l-2 border-slate-300 text-[10pt] italic whitespace-pre-line">
                <div className="font-bold not-italic mb-1 text-slate-600">Lời giải:</div>
                <MathText text={solution} />
              </div>
            )}
            {!settings.showSolutions && settings.linesPerQuestion > 0 && (
              <div className="ml-8 mt-2 space-y-0">
                {Array.from({ length: settings.linesPerQuestion }).map((_, i) => (
                  <div key={i} className="border-b border-dotted h-8 w-full border-slate-300"></div>
                ))}
              </div>
            )}
          </div>
        );
      case 'SA':
      case 'TF':
        return (
          <div className="mb-8 print-break-inside-avoid">
            <div className="flex items-start gap-2 mb-3">
              <span className={styles.questionLabel}>Câu {index}:</span>
              <div className="flex-1 font-medium leading-relaxed">
                <MathText text={content} />
              </div>
            </div>
            {item.options && (
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 ml-8">
                {item.options.map((opt, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full border border-slate-800 flex items-center justify-center text-[8pt] font-bold shrink-0 mt-0.5">
                      {item.type === 'TF' ? String.fromCharCode(97 + i) : String.fromCharCode(65 + i)}
                    </div>
                    <div className="flex-1 text-[10pt]"><MathText text={processContent(opt)} /></div>
                  </div>
                ))}
              </div>
            )}
            {settings.showSolutions && solution && (
              <div className="ml-8 mt-3 p-3 bg-slate-50 border-l-2 border-slate-300 text-[10pt] italic whitespace-pre-line">
                <div className="font-bold not-italic mb-1 text-slate-600">Lời giải:</div>
                <MathText text={solution} />
              </div>
            )}
          </div>
        );
      case 'TLN':
        return (
          <div className="mb-8 print-break-inside-avoid">
            <div className="flex items-start gap-2 mb-2">
              <span className={styles.questionLabel}>Câu {index}:</span>
              <div className="flex-1 font-medium leading-relaxed">
                <MathText text={content} />
              </div>
            </div>
            {settings.showSolutions && solution && (
              <div className="ml-8 p-3 bg-slate-50 border-l-2 border-slate-300 text-[10pt] italic whitespace-pre-line">
                <div className="font-bold not-italic mb-1 text-slate-600">Đáp án:</div>
                <MathText text={solution} />
              </div>
            )}
            {!settings.showSolutions && (
              <div className="ml-8 mt-2 h-12 border-b-2 border-slate-200 flex items-end pb-1">
                <span className="text-xs font-bold text-slate-300 uppercase">Trả lời: ......................................................................................................................................................</span>
              </div>
            )}
          </div>
        );
      case 'TL':
        return (
          <div className="mb-8 print-break-inside-avoid">
            <div className="flex items-start gap-2 mb-2">
              <span className={styles.questionLabel}>Câu {index}:</span>
              <div className="flex-1 font-medium leading-relaxed">
                <MathText text={content} />
              </div>
            </div>
            {settings.showSolutions && solution && (
              <div className="ml-8 p-3 bg-slate-50 border-l-2 border-slate-300 text-[10pt] italic whitespace-pre-line">
                <div className="font-bold not-italic mb-1 text-slate-600">Lời giải:</div>
                <MathText text={solution} />
              </div>
            )}
            {!settings.showSolutions && settings.linesPerQuestion > 0 && (
              <div className="ml-8 mt-2 space-y-0">
                {Array.from({ length: settings.linesPerQuestion }).map((_, i) => (
                  <div key={i} className="border-b border-dotted h-8 w-full border-slate-300"></div>
                ))}
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  // Check if we have structured lessons
  const hasStructuredLessons = lessons.some(l => l.selectedForPrint && l.items && l.items.length > 0);

  // Group questions by chapter and then by lessonName (for standard mode)
  const groupedByChapter = allQuestions.reduce((acc, q) => {
    const chapter = q.chapter || '';
    if (!acc[chapter]) acc[chapter] = {};
    const lesson = q.lessonName || 'Chung';
    if (!acc[chapter][lesson]) acc[chapter][lesson] = [];
    acc[chapter][lesson].push(q);
    return acc;
  }, {} as Record<string, Record<string, Question[]>>);

  const chapters = Object.keys(groupedByChapter);

  return (
    <div className="min-h-screen bg-slate-800 print:bg-white pb-12 print:p-0 print:block">
      <div className="no-print bg-slate-900 border-b border-slate-700 p-4 sticky top-0 z-50 flex flex-col gap-4 shadow-xl">
         <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 shrink-0"><IconPrint /> In Phiếu Học Tập Thông Minh</h2>
            <div className="flex gap-4 shrink-0">
               <button 
                 onClick={() => {
                   if (window.MathJax && window.MathJax.typesetPromise) {
                     window.MathJax.typesetPromise().catch((err: any) => console.warn(err));
                   }
                 }} 
                 className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
               >
                 <IconPrint /> Tải lại công thức
               </button>
               <button 
                 onClick={() => {
                   if (window.MathJax && window.MathJax.typesetPromise) {
                     window.MathJax.typesetPromise().then(() => {
                       window.print();
                     });
                   } else {
                     window.print();
                   }
                 }} 
                 className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
               >
                 <IconPrint /> In Phiếu (Ctrl+P)
               </button>
               <button onClick={onClose} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-all"><IconX /> Đóng</button>
            </div>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-800 px-4 py-3 rounded-lg border border-slate-700 w-full">
            <div className="space-y-3">
               <div className="flex items-center justify-between gap-2">
                  <label className="text-slate-400 text-xs font-bold uppercase">Mẫu phiếu:</label>
                  <select 
                     value={settings.template} 
                     onChange={(e) => onUpdateSetting('template', e.target.value)}
                     className="bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-xs outline-none focus:border-blue-500 w-32"
                  >
                     <option value="standard">Tiêu chuẩn</option>
                     <option value="geometry">Hình học (2/5 - 3/5)</option>
                     <option value="oli">Phiếu 3 (Ô li)</option>
                     <option value="primary_writing">Tiểu học: Tập viết</option>
                     <option value="primary_matching">Tiểu học: Nối chữ</option>
                     <option value="primary_creative">Tiểu học: Sáng tạo</option>
                     <option value="hs_exam">THPT: Trắc nghiệm</option>
                     <option value="hs_cornell">THPT: Ghi chú Cornell</option>
                     <option value="hs_lab">THPT: Báo cáo thực hành</option>
                     <option value="hs_grid">THPT: Đồ thị / Ô vuông</option>
                     <option value="hs_essay">THPT: Tự luận (có lề)</option>
                     <option value="math_polya">Toán: Phương pháp G. Polya</option>
                     <option value="math_problem_solving">Toán: Giải quyết vấn đề (4 bước)</option>
                     <option value="math_mindmap">Toán: Sơ đồ tư duy & Phân tích</option>
                  </select>
               </div>
               <div className="flex items-center justify-between gap-2">
                  <label className="text-slate-400 text-xs font-bold uppercase">Phong cách:</label>
                  <select 
                     value={settings.style} 
                     onChange={(e) => onUpdateSetting('style', e.target.value)}
                     className="bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-xs outline-none focus:border-blue-500 w-32"
                  >
                     <option value="default">Mặc định</option>
                     <option value="modern">Hiện đại</option>
                     <option value="aesthetic">Thẩm mỹ</option>
                     <option value="sophisticated">Tinh tế</option>
                     <option value="cute">Dễ thương</option>
                     <option value="creative">Sáng tạo</option>
                     <option value="minimalist">Tối giản</option>
                     <option value="classic">Cổ điển</option>
                     <option value="vintage">Hoài cổ</option>
                     <option value="nature">Tự nhiên</option>
                     <option value="royal">Hoàng gia</option>
                  </select>
               </div>
            </div>

            <div className="space-y-3">
               <div className="flex items-center justify-between gap-2">
                  <label className="text-slate-400 text-xs font-bold uppercase">Font chữ:</label>
                  <select 
                     value={settings.font} 
                     onChange={(e) => onUpdateSetting('font', e.target.value)}
                     className="bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-xs outline-none focus:border-blue-500 w-32"
                  >
                     <option value="font-roboto">Roboto</option>
                     <option value="font-opensans">Open Sans</option>
                     <option value="font-montserrat">Montserrat</option>
                     <option value="font-nunito">Nunito</option>
                     <option value="font-lora">Lora</option>
                     <option value="font-merriweather">Merriweather</option>
                  </select>
               </div>
               <div className="flex items-center justify-between gap-2">
                  <label className="text-slate-400 text-xs font-bold uppercase">Số cột:</label>
                  <select 
                     value={settings.columns} 
                     onChange={(e) => onUpdateSetting('columns', Number(e.target.value))}
                     className="bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-xs outline-none focus:border-blue-500 w-32"
                  >
                     <option value={1}>1 Cột</option>
                     <option value={2}>2 Cột</option>
                  </select>
               </div>
            </div>

            <div className="space-y-3">
               <div className="flex items-center justify-between gap-2">
                  <label className="text-slate-400 text-xs font-bold uppercase">Cỡ chữ: {settings.fontSize}pt</label>
                  <input 
                    type="range" min="8" max="24" step="0.5"
                    value={settings.fontSize}
                    onChange={e => onUpdateSetting('fontSize', parseFloat(e.target.value))}
                    className="w-32 accent-blue-500"
                  />
               </div>
               <div className="flex items-center justify-between gap-2">
                  <label className="text-slate-400 text-xs font-bold uppercase">Dãn dòng: {settings.lineSpacing}</label>
                  <input 
                    type="range" min="1" max="3" step="0.1"
                    value={settings.lineSpacing}
                    onChange={e => onUpdateSetting('lineSpacing', parseFloat(e.target.value))}
                    className="w-32 accent-blue-500"
                  />
               </div>
            </div>

            <div className="space-y-3">
               <div className="flex items-center justify-between gap-2">
                  <label className="text-slate-400 text-xs font-bold uppercase">Lề trang: {settings.margins}mm</label>
                  <input 
                    type="range" min="5" max="40" step="1"
                    value={settings.margins}
                    onChange={e => onUpdateSetting('margins', parseInt(e.target.value))}
                    className="w-32 accent-blue-500"
                  />
               </div>
               <div className="flex items-center justify-between gap-2">
                  <label className="text-slate-400 text-xs font-bold uppercase">Dòng kẻ: {settings.linesPerQuestion}</label>
                  <input 
                    type="number" min="0" max="20"
                    value={settings.linesPerQuestion}
                    onChange={e => onUpdateSetting('linesPerQuestion', parseInt(e.target.value))}
                    className="w-12 bg-slate-900 text-white border border-slate-600 rounded px-1 py-1 text-xs text-center"
                  />
               </div>
            </div>

            <div className="md:col-span-2 lg:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 pt-2 border-t border-slate-700">
               <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer group">
                     <input type="checkbox" checked={settings.showKeyKnowledge} onChange={e => onUpdateSetting('showKeyKnowledge', e.target.checked)} className="w-4 h-4 accent-blue-500" />
                     <span className="text-slate-300 text-sm font-semibold group-hover:text-white transition-colors">Kiến thức trọng tâm</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                     <input type="checkbox" checked={settings.showSolutions} onChange={e => onUpdateSetting('showSolutions', e.target.checked)} className="w-4 h-4 accent-blue-500" />
                     <span className="text-slate-300 text-sm font-semibold group-hover:text-white transition-colors">In lời giải</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                     <input type="checkbox" checked={settings.showQuickAnswerKey} onChange={e => onUpdateSetting('showQuickAnswerKey', e.target.checked)} className="w-4 h-4 accent-blue-500" />
                     <span className="text-slate-300 text-sm font-semibold group-hover:text-white transition-colors">Bảng đáp án nhanh</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                     <input type="checkbox" checked={settings.fillInBlanks} onChange={e => onUpdateSetting('fillInBlanks', e.target.checked)} className="w-4 h-4 accent-blue-500" />
                     <span className="text-slate-300 text-sm font-semibold group-hover:text-white transition-colors">Để trống công thức</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                     <input type="checkbox" checked={settings.showQRCode} onChange={e => onUpdateSetting('showQRCode', e.target.checked)} className="w-4 h-4 accent-blue-500" />
                     <span className="text-slate-300 text-sm font-semibold group-hover:text-white transition-colors">Hiện QR</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                     <input type="checkbox" checked={settings.showFooter} onChange={e => onUpdateSetting('showFooter', e.target.checked)} className="w-4 h-4 accent-blue-500" />
                     <span className="text-slate-300 text-sm font-semibold group-hover:text-white transition-colors">Hiện Chữ ký/Điểm</span>
                  </label>
               </div>
               <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={settings.title} 
                    onChange={e => onUpdateSetting('title', e.target.value)}
                    placeholder="Tên phiếu / Chương..."
                    className="flex-1 bg-slate-900 text-white border border-slate-600 rounded px-3 py-1 text-sm outline-none focus:border-blue-500"
                  />
                  <input 
                    type="text" 
                    value={settings.headerInfo} 
                    onChange={e => onUpdateSetting('headerInfo', e.target.value)}
                    placeholder="Thông tin phụ..."
                    className="flex-1 bg-slate-900 text-white border border-slate-600 rounded px-3 py-1 text-sm outline-none focus:border-blue-500"
                  />
               </div>
            </div>
         </div>
      </div>

      <div 
        className={`mx-auto mt-2 bg-white text-black print:p-0 shadow-2xl print:shadow-none w-[210mm] min-h-[297mm] print:w-full print:max-w-full print:min-h-0 print:m-0 box-border print:block print-content-container relative ${settings.font}`}
        style={{ padding: `${settings.margins}mm` }}
      >
         <div className={styles.header}>
            <div className="flex justify-between items-start w-full">
              <div className="flex-1"></div>
              <h1 className={styles.title}>{settings.title}</h1>
              <div className="flex-1 flex justify-end">
                {settings.showDocCode && (
                  <div className="text-sm font-mono font-bold border-2 border-slate-300 px-2 py-1 rounded">
                    Mã: {docCode}
                  </div>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 mt-6 px-4 py-4 border-2 border-slate-100 rounded-2xl bg-slate-50/30">
               <div className="flex gap-2 items-center">
                  <span className="text-sm font-bold text-slate-600 whitespace-nowrap">Họ và tên:</span>
                  <div className="border-b-2 border-slate-300 flex-1 h-6"></div>
               </div>
               <div className="flex gap-2 items-center">
                  <span className="text-sm font-bold text-slate-600 whitespace-nowrap">Mã học sinh:</span>
                  <div className="border-b-2 border-slate-300 flex-1 h-6"></div>
               </div>
               <div className="flex gap-2 items-center">
                  <span className="text-sm font-bold text-slate-600 whitespace-nowrap">Lớp:</span>
                  <div className="border-b-2 border-slate-300 flex-1 h-6"></div>
               </div>
               <div className="flex gap-2 items-center">
                  <span className="text-sm font-bold text-slate-600 whitespace-nowrap">Thời gian:</span>
                  <div className="border-b-2 border-slate-300 flex-1 h-6"></div>
                  <span className="text-xs font-bold text-slate-400 ml-1">phút</span>
               </div>
            </div>
         </div>

         {settings.showKeyKnowledge && !hasStructuredLessons && (
            <div className="mb-4 w-full text-left">
               <h3 className={styles.sectionTitle}>Kiến Thức Trọng Tâm</h3>
               <div className="flex flex-col gap-0 mt-2">
                  <div className={`border-b border-dotted h-8 w-full ${settings.style === 'default' ? 'border-gray-600' : 'border-current opacity-30'}`}></div>
                  <div className={`border-b border-dotted h-8 w-full ${settings.style === 'default' ? 'border-gray-600' : 'border-current opacity-30'}`}></div>
                  <div className={`border-b border-dotted h-8 w-full ${settings.style === 'default' ? 'border-gray-600' : 'border-current opacity-30'}`}></div>
                  <div className={`border-b border-dotted h-8 w-full ${settings.style === 'default' ? 'border-gray-600' : 'border-current opacity-30'}`}></div>
               </div>
            </div>
         )}

         {settings.showKeyKnowledge && !hasStructuredLessons && <h3 className={styles.sectionTitle}>Bài Tập Thực Hành</h3>}
         
         <div className="flex flex-col gap-y-4 w-full max-w-full">
            {hasStructuredLessons ? (
              lessons.filter(l => l.selectedForPrint && l.items && l.items.length > 0).map((lesson) => (
                <div key={lesson.id} className="w-full">
                  <div className={`mb-4 flex items-center gap-4 ${styles.accentColor} border-b-4 border-double pb-2`}>
                    <h2 className="text-[20pt] font-black uppercase tracking-tighter">{lesson.chapter || lesson.name}</h2>
                    <div className="flex-1"></div>
                  </div>
                  
                  <div className={`mb-2 flex items-center gap-4 ${styles.accentColor}`}>
                    <div className={`h-8 w-1.5 rounded-full ${settings.style === 'default' ? 'bg-black' : 'bg-current'}`}></div>
                    <h3 className="text-[15pt] font-bold uppercase tracking-tight">{lesson.name}</h3>
                    <div className={`flex-1 border-b-2 border-dashed ${settings.style === 'default' ? 'border-gray-300' : 'border-current opacity-20'}`}></div>
                  </div>

                  <div className="flex flex-col w-full" style={{ fontSize: `${settings.fontSize}pt`, lineHeight: settings.lineSpacing }}>
                    {lesson.items?.map((item, idx) => (
                      <LessonItemRenderer key={idx} item={item} index={idx + 1} />
                    ))}
                  </div>
                </div>
              ))
            ) : (
              chapters.map((chapterName) => (
                <div key={chapterName} className="w-full">
                  {chapterName && chapters.length > 1 && (
                     <div className={`mb-4 flex items-center gap-4 ${styles.accentColor} border-b-4 border-double pb-2`}>
                        <h2 className="text-[20pt] font-black uppercase tracking-tighter">{chapterName}</h2>
                        <div className="flex-1"></div>
                     </div>
                  )}
                  
                  {Object.keys(groupedByChapter[chapterName]).map((lessonName) => (
                     <div key={lessonName} className="mb-4 last:mb-0">
                        {(lessonName !== 'Chung' || Object.keys(groupedByChapter[chapterName]).length > 1) && (
                           <div className={`mb-2 flex items-center gap-4 ${styles.accentColor}`}>
                              <div className={`h-8 w-1.5 rounded-full ${settings.style === 'default' ? 'bg-black' : 'bg-current'}`}></div>
                              <h3 className="text-[15pt] font-bold uppercase tracking-tight">{lessonName}</h3>
                              <div className={`flex-1 border-b-2 border-dashed ${settings.style === 'default' ? 'border-gray-300' : 'border-current opacity-20'}`}></div>
                           </div>
                        )}
                        
                        <div 
                          className={settings.columns === 2 ? "grid grid-cols-2 gap-x-10 gap-y-4 w-full max-w-full" : "flex flex-col gap-y-4 w-full max-w-full"}
                          style={{ fontSize: `${settings.fontSize}pt`, lineHeight: settings.lineSpacing }}
                        >
                          {groupedByChapter[chapterName][lessonName].map(q => (
                             <div key={q.id} className={`print-break-inside-avoid text-left break-inside-avoid w-full overflow-visible ${settings.template === 'geometry' ? 'flex gap-6' : ''}`}>
                                {settings.template === 'geometry' && (
                                  <div className={`w-2/5 border rounded-lg overflow-hidden relative min-h-[150px] flex items-center justify-center shrink-0 ${settings.style === 'default' ? 'border-gray-300' : 'border-current opacity-60'}`}>
                                     {q.img ? (
                                       <img 
                                         src={q.img} 
                                         alt={`Hình câu ${q.id}`} 
                                         className="max-w-full max-h-full object-contain" 
                                         referrerPolicy="no-referrer"
                                       />
                                     ) : (
                                       <div className="absolute inset-0 grid-oli-primary opacity-50"></div>
                                     )}
                                  </div>
                                )}

                                <div className={settings.template === 'geometry' ? 'w-3/5' : 'w-full'}>
                                  <div className="mb-2 text-left leading-relaxed">
                                     <span className={styles.questionLabel}>Câu {q.id}: </span>
                                     <span className="font-normal"><MathText text={processContent(q.q)} /></span>
                                  </div>
                                  
                                  {settings.template !== 'geometry' && q.img && (
                                    <div className="my-4 flex justify-center max-h-[80mm]">
                                      <img 
                                        src={q.img} 
                                        alt={`Hình câu ${q.id}`} 
                                        className="max-w-full max-h-full object-contain border border-gray-200 rounded" 
                                        referrerPolicy="no-referrer"
                                      />
                                    </div>
                                  )}

                                  {q.img2 && (
                                    <div className="my-4 flex justify-center max-h-[80mm]">
                                      <img 
                                        src={q.img2} 
                                        alt={`Hình câu ${q.id} - 2`} 
                                        className="max-w-full max-h-full object-contain border border-gray-200 rounded" 
                                        referrerPolicy="no-referrer"
                                      />
                                    </div>
                                  )}

                                  {q.type === 'quiz' && q.shuffledOptions && (
                                     <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-3">
                                        {q.shuffledOptions.map((opt, i) => (
                                           <div key={i} className="flex items-start gap-2">
                                              <div className={`w-5 h-5 rounded-full border border-black flex items-center justify-center text-[8pt] font-bold shrink-0 mt-0.5 ${settings.showSolutions && opt === q.a ? 'bg-green-100 border-green-600 text-green-700' : ''}`}>
                                                 {String.fromCharCode(65 + i)}
                                              </div>
                                              <div className="flex-1"><MathText text={processContent(opt)} /></div>
                                           </div>
                                        ))}
                                     </div>
                                  )}

                                  {settings.template === 'oli' && (
                                     <div className="mt-4 space-y-0">
                                        {Array.from({length: settings.linesPerQuestion}).map((_, i) => (
                                           <div key={i} className="grid-oli-primary h-8 w-full border-b border-blue-200"></div>
                                        ))}
                                     </div>
                                  )}
                                  {settings.template === 'primary_writing' && (
                                     <div className="mt-4 space-y-0">
                                        {Array.from({length: settings.linesPerQuestion}).map((_, i) => (
                                           <div key={i} className="grid-writing h-12 w-full border-b border-gray-300"></div>
                                        ))}
                                     </div>
                                  )}
                                  {settings.template === 'primary_matching' && (
                                     <div className="flex justify-between items-center mt-6 px-10">
                                        <div className="w-1/3 h-12 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-300 font-bold italic">Vế A</div>
                                        <div className="w-1/4 border-t-2 border-dotted border-gray-200"></div>
                                        <div className="w-1/3 h-12 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-300 font-bold italic">Vế B</div>
                                     </div>
                                  )}
                                  {settings.template === 'primary_creative' && (
                                     <div 
                                       className="w-full primary-creative-frame mt-4" 
                                       style={{ height: `${Math.max(settings.linesPerQuestion * 15, 40)}mm` }}
                                     >
                                        <div className="absolute bottom-2 right-4 text-xs text-gray-400 italic">Góc sáng tạo của em</div>
                                     </div>
                                  )}
                                  {settings.template === 'hs_exam' && (
                                     <div className="grid grid-cols-2 gap-4 mt-4">
                                        <div className="flex items-center gap-2"><div className="w-6 h-6 border-2 border-black rounded-full flex items-center justify-center font-bold text-sm">A</div> <div className="border-b border-dotted flex-1 h-4"></div></div>
                                        <div className="flex items-center gap-2"><div className="w-6 h-6 border-2 border-black rounded-full flex items-center justify-center font-bold text-sm">B</div> <div className="border-b border-dotted flex-1 h-4"></div></div>
                                        <div className="flex items-center gap-2"><div className="w-6 h-6 border-2 border-black rounded-full flex items-center justify-center font-bold text-sm">C</div> <div className="border-b border-dotted flex-1 h-4"></div></div>
                                        <div className="flex items-center gap-2"><div className="w-6 h-6 border-2 border-black rounded-full flex items-center justify-center font-bold text-sm">D</div> <div className="border-b border-dotted flex-1 h-4"></div></div>
                                     </div>
                                  )}
                                  {settings.template === 'hs_cornell' && (
                                     <div className="flex border-2 border-gray-300 rounded-lg mt-4 min-h-[100px]">
                                        <div className="w-1/3 border-r-2 border-gray-200 p-2 text-[9pt] text-gray-400 italic">Từ khóa / Câu hỏi</div>
                                        <div className="flex-1 p-2">
                                           {Array.from({length: Math.max(settings.linesPerQuestion, 3)}).map((_, i) => (
                                              <div key={i} className="border-b border-dotted h-6 w-full border-gray-200"></div>
                                           ))}
                                        </div>
                                     </div>
                                  )}
                                  {settings.template === 'hs_lab' && (
                                     <div className="space-y-4 mt-4">
                                        <div className="flex gap-2"><span className="font-bold text-sm min-w-[100px]">Hiện tượng:</span> <div className="border-b border-dotted flex-1 h-5"></div></div>
                                        <div className="flex gap-2"><span className="font-bold text-sm min-w-[100px]">Giải thích:</span> <div className="border-b border-dotted flex-1 h-5"></div></div>
                                        <div className="flex gap-2"><span className="font-bold text-sm min-w-[100px]">Kết luận:</span> <div className="border-b border-dotted flex-1 h-5"></div></div>
                                     </div>
                                  )}
                                  {settings.template === 'hs_grid' && (
                                     <div 
                                       className={`w-full grid-hs-math border ${settings.style === 'default' ? 'border-gray-300' : 'border-current opacity-40'} mt-4`} 
                                       style={{ height: `${settings.linesPerQuestion * 12}mm` }}
                                     ></div>
                                  )}
                                  {settings.template === 'hs_essay' && (
                                     <div className="flex mt-4 border border-gray-200 rounded-lg overflow-hidden">
                                        <div className="w-24 hs-essay-margin bg-gray-50"></div>
                                        <div className="flex-1 p-4">
                                           {Array.from({length: settings.linesPerQuestion + 2}).map((_, i) => (
                                              <div key={i} className="border-b border-dotted h-8 w-full border-gray-300"></div>
                                           ))}
                                        </div>
                                     </div>
                                  )}
                                  {settings.template === 'math_polya' && (
                                     <div className="mt-4 border-2 border-blue-100 rounded-xl overflow-hidden">
                                        <div className="grid grid-cols-2 border-b-2 border-blue-100">
                                           <div className="p-3 border-r-2 border-blue-100">
                                              <div className="text-xs font-bold text-blue-600 uppercase mb-2">Giả thiết (GT)</div>
                                              <div className="h-20 border-b border-dotted border-blue-200"></div>
                                              <div className="h-20 border-b border-dotted border-blue-200"></div>
                                           </div>
                                           <div className="p-3">
                                              <div className="text-xs font-bold text-blue-600 uppercase mb-2">Kết luận (KL)</div>
                                              <div className="h-20 border-b border-dotted border-blue-200"></div>
                                              <div className="h-20 border-b border-dotted border-blue-200"></div>
                                           </div>
                                        </div>
                                        <div className="p-3 border-b-2 border-blue-100 bg-blue-50/30">
                                           <div className="text-xs font-bold text-blue-600 uppercase mb-2">Phương pháp & Công thức</div>
                                           <div className="h-16 border-b border-dotted border-blue-200"></div>
                                        </div>
                                        <div className="p-3">
                                           <div className="text-xs font-bold text-blue-600 uppercase mb-2">Trình bày lời giải</div>
                                           {Array.from({length: settings.linesPerQuestion + 3}).map((_, i) => (
                                              <div key={i} className="border-b border-dotted h-8 w-full border-blue-100"></div>
                                           ))}
                                        </div>
                                     </div>
                                  )}
                                  {settings.template === 'math_problem_solving' && (
                                     <div className="mt-4 space-y-4">
                                        <div className="border-l-4 border-emerald-500 pl-4 py-1">
                                           <div className="text-xs font-bold text-emerald-600 uppercase">Bước 1: Tìm hiểu bài toán</div>
                                           <div className="h-12 border-b border-dotted border-emerald-200"></div>
                                        </div>
                                        <div className="border-l-4 border-amber-500 pl-4 py-1">
                                           <div className="text-xs font-bold text-amber-600 uppercase">Bước 2: Lập kế hoạch giải</div>
                                           <div className="h-12 border-b border-dotted border-amber-200"></div>
                                        </div>
                                        <div className="border-l-4 border-blue-500 pl-4 py-1">
                                           <div className="text-xs font-bold text-blue-600 uppercase">Bước 3: Thực hiện kế hoạch</div>
                                           {Array.from({length: settings.linesPerQuestion + 2}).map((_, i) => (
                                              <div key={i} className="border-b border-dotted h-7 w-full border-blue-200"></div>
                                           ))}
                                        </div>
                                        <div className="border-l-4 border-purple-500 pl-4 py-1">
                                           <div className="text-xs font-bold text-purple-600 uppercase">Bước 4: Kiểm tra & Mở rộng</div>
                                           <div className="h-12 border-b border-dotted border-purple-200"></div>
                                        </div>
                                     </div>
                                  )}
                                  {settings.template === 'math_mindmap' && (
                                     <div className="mt-4 flex flex-col gap-4">
                                        <div className="w-full h-48 border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center text-slate-400 font-bold italic bg-slate-50/50">
                                           Vẽ sơ đồ tư duy / Phân tích ý tưởng tại đây
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                           <div className="border-2 border-slate-200 rounded-xl p-3">
                                              <div className="text-[10pt] font-bold text-slate-700 mb-2">Kiến thức trọng tâm</div>
                                              {Array.from({length: 4}).map((_, i) => (
                                                 <div key={i} className="border-b border-dotted h-6 w-full border-slate-200"></div>
                                              ))}
                                           </div>
                                           <div className="border-2 border-slate-200 rounded-xl p-3">
                                              <div className="text-[10pt] font-bold text-slate-700 mb-2">Lưu ý / Bẫy cần tránh</div>
                                              {Array.from({length: 4}).map((_, i) => (
                                                 <div key={i} className="border-b border-dotted h-6 w-full border-slate-200"></div>
                                              ))}
                                           </div>
                                        </div>
                                     </div>
                                  )}
 
                                  {settings.showSolutions && q.h && (
                                     <div className={`mt-4 p-3 rounded border-l-4 ${settings.style === 'default' ? 'bg-gray-50 border-gray-400' : 'bg-current/5 border-current'} text-[10pt]`}>
                                        <div className="font-bold mb-1">Hướng dẫn giải:</div>
                                        <MathText text={processContent(q.h)} />
                                        {q.sub && <div className="mt-2 pt-2 border-t border-gray-200 italic text-gray-600"><MathText text={processContent(q.sub)} /></div>}
                                     </div>
                                  )}
 
                                  {!settings.showSolutions && settings.linesPerQuestion > 0 && settings.template === 'standard' && (
                                     <div className="mt-4 space-y-0">
                                        {Array.from({length: settings.linesPerQuestion}).map((_, i) => (
                                           <div key={i} className={`border-b border-dotted h-8 w-full ${settings.style === 'default' ? 'border-gray-400' : 'border-current opacity-40'}`}></div>
                                        ))}
                                     </div>
                                  )}
                                </div>
                             </div>
                          ))}
                        </div>
                     </div>
                  ))}
                </div>
              ))
            )}
         </div>

         {/* Page Number */}
         <div className="page-number-circle"></div>
      </div>

       {settings.showSolutions && (
        <div 
          className={`mx-auto mt-8 bg-white text-black print:p-0 shadow-2xl print:shadow-none w-[210mm] min-h-[297mm] print:w-full print:max-w-full print:min-h-0 print:m-0 box-border print:block print-content-container relative ${settings.font} break-before-page`}
          style={{ padding: `${settings.margins}mm` }}
        >
          <div className={styles.header}>
            <h1 className={styles.title}>Hướng Dẫn Giải Chi Tiết</h1>
            <p className="text-slate-500 italic text-sm mt-2">(Kèm theo: {settings.title})</p>
          </div>

          <div 
            className="flex flex-col gap-y-10 w-full max-w-full"
            style={{ fontSize: `${settings.fontSize}pt`, lineHeight: settings.lineSpacing }}
          >
            {chapters.map((chapterName) => (
               <div key={`sol-chapter-${chapterName}`} className="w-full">
                  {chapterName && chapters.length > 1 && (
                     <div className={`mb-6 flex items-center gap-4 ${styles.accentColor} border-b-2 pb-1`}>
                        <h2 className="text-[14pt] font-black uppercase tracking-tight">{chapterName}</h2>
                     </div>
                  )}
                  
                  {Object.keys(groupedByChapter[chapterName]).map((lessonName) => (
                     <div key={`sol-lesson-${lessonName}`} className="mb-8 last:mb-0">
                        {(lessonName !== 'Chung' || Object.keys(groupedByChapter[chapterName]).length > 1) && (
                           <div className={`mb-4 flex items-center gap-3 ${styles.accentColor} opacity-70`}>
                              <div className="h-4 w-1 bg-current rounded-full"></div>
                              <h3 className="text-[12pt] font-bold uppercase tracking-tight">{lessonName}</h3>
                           </div>
                        )}
                        
                        <div className="grid grid-cols-1 gap-y-4">
                          {groupedByChapter[chapterName][lessonName].map(q => {
                            const hintText = q.h || q.a || '';
                            return (
                              <div key={`sol-${q.id}`} className="print-break-inside-avoid text-left break-inside-avoid w-full border-b border-slate-100 pb-6 last:border-0">
                                <div className="mb-3 flex items-center gap-2">
                                  <div className={`w-8 h-8 rounded-lg ${settings.style === 'default' ? 'bg-black text-white' : 'bg-current text-white'} flex items-center justify-center font-bold text-sm`}>
                                     {q.id}
                                  </div>
                                  <span className="font-black text-slate-800 uppercase tracking-tight">Hướng dẫn giải</span>
                                </div>
                                <div className="pl-6 border-l-4 border-slate-200 py-1 leading-relaxed text-slate-700">
                                  <MathText text={hintText} />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                     </div>
                  ))}
               </div>
            ))}
          </div>
          <div className="page-number-circle"></div>
        </div>
      )}
    </div>
  );
};
