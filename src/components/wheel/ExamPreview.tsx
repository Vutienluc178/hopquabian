/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { IconPrint, IconX, IconFile, IconRefresh } from '../Icons';
import { MathText } from '../MathText';
import { Question, ExamPart1Question, ExamPart2Question, ExamPart3Question, ExamSettings, ExamData } from '../../types';
import { 
  Document, 
  Packer, 
  Paragraph, 
  TextRun, 
  AlignmentType, 
  Math as DocxMath,
  ImageRun,
  UnderlineType,
  PageBreak,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  MathRun,
  MathFraction,
  MathSuperScript,
  MathSubScript,
  MathSubSuperScript,
  MathRadical,
  MathFunction,
  MathRoundBrackets,
  MathCurlyBrackets,
  MathSquareBrackets,
  MathDenominator,
  MathNumerator,
  MathLimit,
  MathLimitUpper,
  MathLimitLower,
  MathDegree,
  MathIntegral,
  MathSum
} from "docx";
import { saveAs } from "file-saver";

interface ExamPreviewProps {
  show: boolean;
  onClose: () => void;
  examData: ExamData;
  examSettings: ExamSettings;
  printFont: string;
  setPrintFont: (font: string) => void;
  printStyle: string;
  setPrintStyle: (style: string) => void;
  printShowSolutions: boolean;
  setPrintShowSolutions: (show: boolean) => void;
  printTemplate: string;
  setPrintTemplate: (template: string) => void;
  printColumns: number;
  setPrintColumns: (cols: number) => void;
  printWritingLines: boolean;
  setPrintWritingLines: (show: boolean) => void;
  printLines: number;
  onUpdateSettings: (settings: Partial<ExamSettings>) => void;
  onMix: () => void;
}

export const ExamPreview: React.FC<ExamPreviewProps> = ({
  show,
  onClose,
  examData,
  examSettings,
  printFont,
  setPrintFont,
  printStyle,
  setPrintStyle,
  printShowSolutions,
  setPrintShowSolutions,
  printTemplate,
  setPrintTemplate,
  printColumns,
  setPrintColumns,
  printWritingLines,
  setPrintWritingLines,
  printLines,
  onUpdateSettings,
  onMix
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const docCode = React.useMemo(() => Math.floor(100000 + Math.random() * 900000).toString(), []);

  React.useEffect(() => {
    if (show && window.MathJax && window.MathJax.typesetPromise) {
      const timer = setTimeout(() => {
        window.MathJax.typesetPromise().catch((err: any) => console.log(err));
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [show, examData, examSettings, printFont, printStyle, printColumns, printWritingLines, printLines]);

  if (!show) return null;

  const getStyleClasses = () => {
    switch (printStyle) {
      case 'modern':
        return {
          header: "mb-1 pt-0 text-left flex justify-between items-center border-b-2 border-blue-600 pb-0.5 bg-blue-50/30 px-2 rounded-t-lg",
          title: "text-lg font-bold text-blue-900 tracking-tight mb-0",
          questionLabel: "text-blue-700 font-bold text-sm mr-1",
          sectionTitle: "text-blue-800 font-bold text-[9pt] pt-0.5 mb-1",
          accentColor: "text-blue-500"
        };
      case 'aesthetic':
        return {
          header: "mb-1 pt-0 text-left flex justify-between items-center border-b-2 border-rose-200 pb-0.5 bg-rose-50/30 px-2 rounded-t-lg",
          title: "text-lg font-serif italic text-rose-900 tracking-tight mb-0",
          questionLabel: "text-rose-700 font-bold text-sm mr-1",
          sectionTitle: "text-rose-800 font-serif italic text-[9pt] pt-0.5 mb-1",
          accentColor: "text-rose-400"
        };
      case 'sophisticated':
        return {
          header: "mb-1 pt-0 text-left flex justify-between items-center border-y border-slate-900 pb-0.5 bg-slate-50 px-2",
          title: "text-lg font-light tracking-[0.2em] text-slate-900 uppercase mb-0",
          questionLabel: "text-slate-900 font-bold italic text-sm mr-1",
          sectionTitle: "text-slate-900 font-light tracking-[0.1em] pt-0.5 mb-1",
          accentColor: "text-slate-400"
        };
      case 'cute':
        return {
          header: "mb-1 pt-0 text-left flex justify-between items-center border-b-2 border-dashed border-pink-200 pb-0.5 bg-pink-50 px-2 rounded-t-xl",
          title: "text-lg font-black text-pink-500 tracking-tight mb-0",
          questionLabel: "text-pink-600 font-bold text-sm mr-1",
          sectionTitle: "text-pink-600 font-black text-[9pt] bg-pink-100/50 px-2 rounded mb-1",
          accentColor: "text-pink-400"
        };
      case 'creative':
        return {
          header: "mb-1 pt-0 text-left flex justify-between items-center border-b-2 border-yellow-400 pb-0.5 bg-gradient-to-r from-yellow-50 to-orange-50 px-2",
          title: "text-lg font-black text-orange-600 uppercase italic tracking-tight mb-0",
          questionLabel: "text-orange-700 font-bold text-sm mr-1",
          sectionTitle: "text-orange-600 font-black text-[9pt] pt-0.5 mb-1",
          accentColor: "text-orange-500"
        };
      case 'minimalist':
        return {
          header: "mb-1 pt-0 text-left flex justify-between items-center border-b border-black pb-0.5",
          title: "text-lg font-bold text-black tracking-tight mb-0",
          questionLabel: "text-black font-bold text-sm mr-1",
          sectionTitle: "text-black font-bold text-[9pt] pt-0.5 mb-1",
          accentColor: "text-gray-400"
        };
      case 'classic':
        return {
          header: "mb-1 pt-0 text-left flex justify-between items-center border-b-4 border-double border-slate-800 pb-0.5 bg-slate-100 px-2",
          title: "text-lg font-serif font-bold text-slate-900 uppercase tracking-tight mb-0",
          questionLabel: "text-slate-900 font-serif font-bold italic text-sm mr-1",
          sectionTitle: "text-slate-900 font-serif font-bold text-[9pt] pt-0.5 mb-1",
          accentColor: "text-slate-600"
        };
      case 'vintage':
        return {
          header: "mb-1 pt-0 text-left flex justify-between items-center border-b-2 border-[#d4c5a1] pb-0.5 bg-[#f4ecd8] px-2",
          title: "text-lg font-serif text-[#5d4037] uppercase tracking-tight mb-0",
          questionLabel: "text-[#795548] font-bold text-sm mr-1",
          sectionTitle: "text-[#5d4037] font-serif text-[9pt] pt-0.5 mb-1",
          accentColor: "text-[#a1887f]"
        };
      case 'nature':
        return {
          header: "mb-1 pt-0 text-left flex justify-between items-center border-b-2 border-emerald-600 pb-0.5 bg-emerald-50 px-2",
          title: "text-lg font-bold text-emerald-900 tracking-tight mb-0",
          questionLabel: "text-emerald-800 font-bold text-sm mr-1",
          sectionTitle: "text-emerald-800 font-bold text-[9pt] pt-0.5 mb-1",
          accentColor: "text-emerald-500"
        };
      case 'royal':
        return {
          header: "mb-1 pt-0 text-left flex justify-between items-center border-b-2 border-amber-400 pb-0.5 bg-indigo-900 px-2",
          title: "text-lg font-serif font-bold text-amber-400 tracking-tight mb-0",
          questionLabel: "text-amber-500 font-bold text-sm mr-1",
          sectionTitle: "text-amber-600 font-serif font-bold text-[9pt] pt-0.5 mb-1",
          accentColor: "text-indigo-300"
        };
      default:
        return {
          header: "flex justify-between mb-10 border-b-2 border-black pb-4",
          title: "text-2xl font-bold uppercase tracking-widest",
          questionLabel: "font-bold",
          sectionTitle: "text-lg font-bold mb-4 border-l-4 border-black pl-2",
          accentColor: ""
        };
    }
  };

  const styles = getStyleClasses();

  const containerPadding = (printTemplate === 'eco_compact' || printTemplate === 'eco_spaced') ? 'p-[5mm]' : 'p-[20mm]';
  const lineSpacingClass = printTemplate === 'eco_spaced' ? 'leading-relaxed' : 'leading-tight';
  const customFontSize = examSettings.fontSize ? { fontSize: `${examSettings.fontSize}pt` } : {};
  const customLineHeight = examSettings.lineSpacing ? { lineHeight: examSettings.lineSpacing } : {};

  const isCompact = true; // Force compact for all styles
  
  const spacing = {
    section: 'mb-1',
    questionGap: 'gap-y-1',
    part2Gap: 'gap-y-2',
    questionMb: 'mb-0',
    infoBoxMb: 'mb-1',
    optionsMt: 'mt-0',
    optionsGap: 'gap-x-4 gap-y-0',
    imgMy: 'my-1',
    part2OptionsSpace: 'space-y-0',
    part2MinH: 'min-h-[1rem]'
  };

  const downloadAnswerKey = () => {
    let csv = "Mã đề,Câu,Phần,Đáp án\n";
    
    versionsToRender.forEach(vData => {
      const code = vData.code || "101";
      
      vData.part1.forEach((q, i) => {
        csv += `${code},${i + 1},I,${q.a}\n`;
      });
      
      vData.part2.forEach((q, i) => {
        csv += `${code},${i + 1},II,"${q.ansRaw || q.a}"\n`;
      });
      
      vData.part3.forEach((q, i) => {
        csv += `${code},${i + 1},III,"${q.a}"\n`;
      });
    });

    const blob = new Blob(["\ufeff" + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Dap_an_${examSettings.title || 'de_thi'}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderPart1 = (data: ExamData) => (
    <div className={spacing.section}>
      <div className={printTemplate === 'hs_exam' ? 'mb-4 text-lg' : styles.sectionTitle}>
        {printTemplate === 'hs_exam' ? (
          <>
            <strong>Phần I. Câu trắc nghiệm nhiều phương án lựa chọn.</strong> Thí sinh trả lời từ câu 1 đến câu {data.part1.length}. Mỗi câu hỏi chỉ chọn một phương án.
          </>
        ) : (
          `Phần I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu ${data.part1.length}. Mỗi câu hỏi chỉ chọn một phương án.`
        )}
      </div>
      <div className={`grid ${printColumns === 2 ? `grid-cols-2 gap-x-10 ${spacing.questionGap}` : `grid-cols-1 ${spacing.questionGap}`}`}>
        {data.part1.map((q, idx) => (
          <div key={`p1-${idx}`} className="print-break-inside-avoid">
            <div className={spacing.questionMb}>
              <span className={printTemplate === 'hs_exam' ? 'font-bold' : styles.questionLabel}>Câu {idx + 1}: </span>
              <MathText text={q.q} />
            </div>
            {(q.img || q.img2) && (
              <div className={`${spacing.imgMy} flex justify-center gap-4 max-h-[60mm]`}>
                {q.img && <img src={q.img} alt="" className="max-w-[45%] max-h-full object-contain" referrerPolicy="no-referrer" />}
                {q.img2 && <img src={q.img2} alt="" className="max-w-[45%] max-h-full object-contain" referrerPolicy="no-referrer" />}
              </div>
            )}
            <div className={`grid grid-cols-2 ${spacing.optionsGap} ${spacing.optionsMt}`}>
               {q.shuffledOptions.map((opt, i) => (
                 <div key={i} className="flex items-start gap-1">
                   <strong className="shrink-0">{String.fromCharCode(65 + i)}.</strong> 
                   <div className="flex-1"><MathText text={opt} /></div>
                 </div>
               ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPart2 = (data: ExamData) => (
    <div className={spacing.section}>
      <div className={printTemplate === 'hs_exam' ? 'mb-4 text-lg' : styles.sectionTitle}>
        {printTemplate === 'hs_exam' ? (
          <>
            <strong>Phần II. Câu trắc nghiệm chọn đúng - sai.</strong> Thí sinh trả lời từ câu 1 đến câu {data.part2.length}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.
          </>
        ) : (
          `Phần II. Câu trắc nghiệm chọn đúng - sai. Thí sinh trả lời từ câu 1 đến câu ${data.part2.length}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.`
        )}
      </div>
      <div className={`grid ${printColumns === 2 ? `grid-cols-2 gap-x-10 ${spacing.part2Gap}` : `grid-cols-1 ${spacing.part2Gap}`}`}>
        {data.part2.map((q, idx) => (
          <div key={`p2-${idx}`} className="print-break-inside-avoid">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className={spacing.questionMb}>
                  <span className={printTemplate === 'hs_exam' ? 'font-bold' : styles.questionLabel}>Câu {idx + 1}: </span>
                  <MathText text={q.q} />
                </div>
                <div className={`${spacing.part2OptionsSpace} ${isCompact ? 'mt-0.5' : 'mt-3'} pl-4`}>
                  {['a', 'b', 'c', 'd'].map((label, i) => {
                    const isCorrect = q.ansRaw ? q.ansRaw[i] === 'D' : false;
                    return (
                      <div key={label} className="flex items-start gap-2">
                        <span className={`font-bold ${isCorrect ? 'underline' : ''}`}>{label})</span>
                        <div className={`flex-1 border-b border-dotted border-gray-300 ${spacing.part2MinH}`}>
                           {q.options && q.options[i] && <MathText text={q.options[i]} />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              {q.img && (
                <div className="w-1/3 flex items-center justify-center border rounded p-2">
                   <img src={q.img} alt="" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
                </div>
              )}
            </div>
            {printWritingLines && Array.from({ length: printLines }).map((_, i) => (
              <div key={i} className={`border-b border-dotted h-7 w-full mt-1 ${printStyle === 'default' ? 'border-gray-400' : 'border-current opacity-40'}`}></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const renderPart3 = (data: ExamData) => (
    <div className={spacing.section}>
      <div className={printTemplate === 'hs_exam' ? 'mb-4 text-lg' : styles.sectionTitle}>
        {printTemplate === 'hs_exam' ? (
          <>
            <strong>Phần III. Câu trắc nghiệm trả lời ngắn.</strong> Thí sinh trả lời từ câu 1 đến câu {data.part3.length}.
          </>
        ) : (
          `Phần III. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu ${data.part3.length}.`
        )}
      </div>
      <div className={`grid ${printColumns === 2 ? `grid-cols-2 gap-x-10 ${spacing.questionGap}` : `grid-cols-1 ${spacing.questionGap}`}`}>
        {data.part3.map((q, idx) => (
          <div key={`p3-${idx}`} className="print-break-inside-avoid">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className={spacing.questionMb}>
                  <span className={printTemplate === 'hs_exam' ? 'font-bold' : styles.questionLabel}>Câu {idx + 1}: </span>
                  <MathText text={q.q} />
                </div>
                <div className={`${isCompact ? 'mt-2' : 'mt-4'} flex items-center gap-2`}>
                  <span className="font-bold italic">Đáp số:</span>
                  <div className="w-32 border-2 border-black h-10 rounded flex items-center justify-center"></div>
                </div>
                {printWritingLines && (
                  <div className="mt-4 space-y-4">
                    {Array.from({ length: printLines }).map((_, i) => (
                      <div key={i} className="border-b border-dotted border-gray-400 h-6 w-full"></div>
                    ))}
                  </div>
                )}
              </div>
              {q.img && (
                <div className="w-1/3 flex items-center justify-center border rounded p-2">
                  <img src={q.img} alt="" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const versionsToRender = examData.versions && examData.versions.length > 0 ? examData.versions : [examData];

  const texToDocx = (text: string): (TextRun | DocxMath)[] => {
    if (!text) return [];
    
    const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[\s\S]*?\$|\\\[[\s\S]*?\\\]|\\\( [\s\S]*?\\\))/g);
    
    const mmlToDocx = (node: Node): any[] => {
      if (!node) return [];
      
      if (node.nodeType === Node.TEXT_NODE) {
        const t = node.textContent;
        // Only return a MathRun if there's actual content (non-whitespace)
        return (t && t.trim().length > 0) ? [new MathRun(t.trim())] : [];
      }
      
      if (node.nodeType !== Node.ELEMENT_NODE) return [];
      
      const el = node as Element;
      const tagName = el.tagName.toLowerCase().replace(/^.*:/, '');
      
      // Filter out whitespace-only text nodes to ensure correct indexing for structural elements
      const children = Array.from(el.childNodes).filter(n => {
        if (n.nodeType === Node.TEXT_NODE) return n.textContent?.trim().length! > 0;
        return n.nodeType === Node.ELEMENT_NODE;
      });

      switch (tagName) {
        case 'math':
        case 'mrow':
        case 'mstyle':
        case 'semantics':
        case 'annotation':
        case 'annotation-xml':
          return children.flatMap(mmlToDocx);
        case 'mi':
        case 'mn':
        case 'mo':
        case 'ms':
        case 'mtext':
          return [new MathRun(el.textContent || "")];
        case 'mspace':
          return [new MathRun(" ")];
        case 'mfrac':
          if (children.length >= 2) {
            return [new MathFraction({
              numerator: mmlToDocx(children[0]),
              denominator: mmlToDocx(children[1])
            })];
          }
          return children.flatMap(mmlToDocx);
        case 'msup':
          if (children.length >= 2) {
            return [new MathSuperScript({
              children: mmlToDocx(children[0]),
              superScript: mmlToDocx(children[1])
            })];
          }
          return children.flatMap(mmlToDocx);
        case 'msub':
          if (children.length >= 2) {
            return [new MathSubScript({
              children: mmlToDocx(children[0]),
              subScript: mmlToDocx(children[1])
            })];
          }
          return children.flatMap(mmlToDocx);
        case 'msubsup':
          if (children.length >= 3) {
            return [new MathSubSuperScript({
              children: mmlToDocx(children[0]),
              subScript: mmlToDocx(children[1]),
              superScript: mmlToDocx(children[2])
            })];
          }
          return children.flatMap(mmlToDocx);
        case 'msqrt':
          return [new MathRadical({
            children: children.flatMap(mmlToDocx)
          })];
        case 'mroot':
          if (children.length >= 2) {
            return [new MathRadical({
              children: mmlToDocx(children[0]),
              degree: mmlToDocx(children[1])
            })];
          }
          return children.flatMap(mmlToDocx);
        case 'mfenced':
          const open = el.getAttribute('open') || '(';
          const close = el.getAttribute('close') || ')';
          const innerChildren = children.flatMap(mmlToDocx);
          if (open === '(' && close === ')') return [new MathRoundBrackets({ children: innerChildren })];
          if (open === '[' && close === ']') return [new MathSquareBrackets({ children: innerChildren })];
          if (open === '{' && close === '}') return [new MathCurlyBrackets({ children: innerChildren })];
          return innerChildren;
        case 'mover':
          if (children.length >= 2) {
            return [new MathLimitUpper({
              children: mmlToDocx(children[0]),
              limit: mmlToDocx(children[1])
            })];
          }
          return children.flatMap(mmlToDocx);
        case 'munder':
          if (children.length >= 2) {
            return [new MathLimitLower({
              children: mmlToDocx(children[0]),
              limit: mmlToDocx(children[1])
            })];
          }
          return children.flatMap(mmlToDocx);
        case 'munderover':
          return children.flatMap(mmlToDocx);
        default:
          return children.flatMap(mmlToDocx);
      }
    };

    return parts.map(part => {
      if (!part) return new TextRun({ text: "" });

      const isMath = (part.startsWith('$') && part.endsWith('$')) || 
                     (part.startsWith('\\(') && part.endsWith('\\)')) ||
                     (part.startsWith('$$') && part.endsWith('$$')) ||
                     (part.startsWith('\\[') && part.endsWith('\\]'));

      if (isMath) {
        let tex = part;
        if (part.startsWith('$$')) tex = part.slice(2, -2);
        else if (part.startsWith('$')) tex = part.slice(1, -1);
        else if (part.startsWith('\\[')) tex = part.slice(2, -2);
        else if (part.startsWith('\\(')) tex = part.slice(2, -2);

        try {
          if (window.MathJax && (window.MathJax as any).tex2mml) {
            const mml = (window.MathJax as any).tex2mml(tex, { display: part.startsWith('$$') || part.startsWith('\\[') });
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(mml, "text/xml");
            const mathNode = xmlDoc.getElementsByTagName("math")[0];
            if (mathNode) {
              const docxMathChildren = mmlToDocx(mathNode);
              return new DocxMath({
                children: docxMathChildren
              });
            }
          }
        } catch (e) {
          console.error("MathJax conversion error:", e);
        }
        return new TextRun({ text: part });
      }
      return new TextRun({ text: part });
    });
  };

  const fetchImageAsBase64 = async (url: string): Promise<string | null> => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      return null;
    }
  };

  const exportToWord = async () => {
    setIsExporting(true);
    try {
      const allChildren: any[] = [];

    for (const vData of versionsToRender) {
      // Header
      allChildren.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.NONE },
            bottom: { style: BorderStyle.NONE },
            left: { style: BorderStyle.NONE },
            right: { style: BorderStyle.NONE },
            insideHorizontal: { style: BorderStyle.NONE },
            insideVertical: { style: BorderStyle.NONE },
          },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: examSettings.school || "SỞ GIÁO DỤC VÀ ĐÀO TẠO", bold: true, size: 24 })]
                    }),
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: "ĐỀ THI CHÍNH THỨC", bold: true, size: 24, underline: { type: UnderlineType.SINGLE } })]
                    }),
                  ],
                }),
                new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: "KỲ THI TỐT NGHIỆP THPT", bold: true, size: 24 })]
                    }),
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: "Môn: " + (examSettings.subject || "TOÁN"), bold: true, size: 24 })]
                    }),
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: "Thời gian: " + (examSettings.time || "90 phút"), italics: true, size: 22 })]
                    }),
                  ],
                }),
              ],
            }),
          ],
        })
      );

      allChildren.push(new Paragraph({ children: [new TextRun({ text: "" })] }));

      // Student Info
      allChildren.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 1 },
            bottom: { style: BorderStyle.SINGLE, size: 1 },
            left: { style: BorderStyle.SINGLE, size: 1 },
            right: { style: BorderStyle.SINGLE, size: 1 },
          },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({ text: "Họ và tên: ....................................................................................", bold: true, size: 22 }),
                        new TextRun({ text: "  SBD: ...........", bold: true, size: 22 }),
                        new TextRun({ text: "  Mã đề: " + (vData.code || "101"), bold: true, size: 22 }),
                      ]
                    })
                  ],
                  margins: { top: 100, bottom: 100, left: 100, right: 100 }
                })
              ]
            })
          ]
        })
      );

      allChildren.push(new Paragraph({ children: [new TextRun({ text: "" })] }));

      // Part I
      if (vData.part1.length > 0) {
        allChildren.push(new Paragraph({
          children: [new TextRun({ text: "Phần I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu " + vData.part1.length + ". Mỗi câu hỏi chỉ chọn một phương án.", bold: true, size: 24 })]
        }));

        for (const [idx, q] of vData.part1.entries()) {
          allChildren.push(new Paragraph({
            children: [
              new TextRun({ text: `Câu ${idx + 1}: `, bold: true, size: 24 }),
              ...texToDocx(q.q)
            ],
            spacing: { before: 200 }
          }));

          if (q.img) {
            const base64 = await fetchImageAsBase64(q.img);
            if (base64) {
              const data = base64.split(',')[1];
              allChildren.push(new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [new ImageRun({ 
                  data: Uint8Array.from(atob(data), c => c.charCodeAt(0)), 
                  transformation: { width: 300, height: 200 },
                  type: "png" // Assuming png for simplicity, or could detect
                })]
              }));
            }
          }

          const labels = ['A', 'B', 'C', 'D'];
          const options = q.shuffledOptions || q.options;
          
          for (let i = 0; i < options.length; i++) {
            const isCorrect = labels[i] === q.a;
            allChildren.push(new Paragraph({
              indent: { left: 720 },
              children: [
                new TextRun({ 
                  text: labels[i] + ". ", 
                  bold: true,
                  size: 24,
                  underline: isCorrect ? { type: UnderlineType.SINGLE } : undefined
                }),
                ...texToDocx(options[i])
              ]
            }));
          }
        }
      }

      // Part II
      if (vData.part2.length > 0) {
        allChildren.push(new Paragraph({
          children: [new TextRun({ text: "Phần II. Câu trắc nghiệm chọn đúng - sai. Thí sinh trả lời từ câu 1 đến câu " + vData.part2.length + ". Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.", bold: true, size: 24 })],
          spacing: { before: 400 }
        }));

        for (const [idx, q] of vData.part2.entries()) {
          allChildren.push(new Paragraph({
            children: [
              new TextRun({ text: `Câu ${idx + 1}: `, bold: true, size: 24 }),
              ...texToDocx(q.q)
            ],
            spacing: { before: 200 }
          }));

          const labels = ['a', 'b', 'c', 'd'];

          for (let i = 0; i < 4; i++) {
            const isTrue = q.ansRaw ? q.ansRaw[i] === 'D' : false;
            allChildren.push(new Paragraph({
              indent: { left: 720 },
              children: [
                new TextRun({ 
                  text: labels[i] + ") ", 
                  bold: true, 
                  size: 24,
                  underline: isTrue ? { type: UnderlineType.SINGLE } : undefined
                }),
                ...texToDocx(q.options[i] || "")
              ]
            }));
          }

          if (printWritingLines) {
            for (let i = 0; i < printLines; i++) {
              allChildren.push(new Paragraph({
                children: [new TextRun({ text: "................................................................................................................................................", color: "CCCCCC", size: 20 })],
                spacing: { before: 100 }
              }));
            }
          }
        }
      }

      // Part III
      if (vData.part3.length > 0) {
        allChildren.push(new Paragraph({
          children: [new TextRun({ text: "Phần III. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu " + vData.part3.length + ".", bold: true, size: 24 })],
          spacing: { before: 400 }
        }));

        for (const [idx, q] of vData.part3.entries()) {
          allChildren.push(new Paragraph({
            children: [
              new TextRun({ text: `Câu ${idx + 1}: `, bold: true, size: 24 }),
              ...texToDocx(q.q)
            ],
            spacing: { before: 200 }
          }));
          
          if (printWritingLines) {
            for (let i = 0; i < printLines; i++) {
              allChildren.push(new Paragraph({
                children: [new TextRun({ text: "................................................................................................................................................", color: "CCCCCC", size: 20 })],
                spacing: { before: 100 }
              }));
            }
          } else {
            allChildren.push(new Paragraph({
              indent: { left: 720 },
              children: [
                new TextRun({ text: "Đáp số: ....................................", italics: true, size: 24 })
              ]
            }));
          }
        }
      }

      // Solutions
      allChildren.push(new Paragraph({ children: [new PageBreak()] }));
      allChildren.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "HƯỚNG DẪN GIẢI CHI TIẾT", bold: true, size: 28 })]
      }));
      allChildren.push(new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Mã đề: " + (vData.code || "101"), italics: true, size: 22 })]
      }));

      // Part I Sol
      if (vData.part1.length > 0) {
        allChildren.push(new Paragraph({ children: [new TextRun({ text: "Phần I", bold: true, size: 24 })], spacing: { before: 200 } }));
        vData.part1.forEach((q, i) => {
          allChildren.push(new Paragraph({
            children: [
              new TextRun({ text: `Câu ${i + 1}: `, bold: true, size: 22 }),
              new TextRun({ text: `Đáp án: ${q.a}`, color: "008000", bold: true, size: 22 })
            ]
          }));
          if (q.explanation) {
            allChildren.push(new Paragraph({
              indent: { left: 360 },
              children: [...texToDocx(q.explanation)]
            }));
          }
        });
      }

      // Part II Sol
      if (vData.part2.length > 0) {
        allChildren.push(new Paragraph({ children: [new TextRun({ text: "Phần II", bold: true, size: 24 })], spacing: { before: 200 } }));
        vData.part2.forEach((q, i) => {
          allChildren.push(new Paragraph({
            children: [
              new TextRun({ text: `Câu ${i + 1}: `, bold: true, size: 22 }),
              new TextRun({ text: `Đáp án: ${q.a}`, color: "008000", bold: true, size: 22 })
            ]
          }));
          if (q.explanation) {
            allChildren.push(new Paragraph({
              indent: { left: 360 },
              children: [...texToDocx(q.explanation)]
            }));
          }
        });
      }

      // Part III Sol
      if (vData.part3.length > 0) {
        allChildren.push(new Paragraph({ children: [new TextRun({ text: "Phần III", bold: true, size: 24 })], spacing: { before: 200 } }));
        vData.part3.forEach((q, i) => {
          allChildren.push(new Paragraph({
            children: [
              new TextRun({ text: `Câu ${i + 1}: `, bold: true, size: 22 }),
              new TextRun({ text: `Đáp án: ${q.a}`, color: "008000", bold: true, size: 22 })
            ]
          }));
          if (q.explanation) {
            allChildren.push(new Paragraph({
              indent: { left: 360 },
              children: [...texToDocx(q.explanation)]
            }));
          }
        });
      }

      if (versionsToRender.indexOf(vData) < versionsToRender.length - 1) {
        allChildren.push(new Paragraph({ children: [new PageBreak()] }));
      }
    }

    const doc = new Document({
      sections: [{
        properties: {},
        children: allChildren,
      }],
    });

    Packer.toBlob(doc).then(blob => {
      saveAs(blob, `De_thi_THPT_${examSettings.title || "export"}.docx`);
      setIsExporting(false);
    }).catch(err => {
      console.error("Export error:", err);
      setIsExporting(false);
    });

    } catch (err) {
      console.error("Export preparation error:", err);
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-800 print:bg-white pb-12 print:p-0 print:block">
      <div className="no-print bg-slate-900 border-b border-slate-700 p-4 sticky top-0 z-50 flex flex-col md:flex-row gap-4 justify-between items-center shadow-xl">
         <h2 className="text-xl font-bold text-white flex items-center gap-2 shrink-0"><IconPrint /> Đề Thi THPT Quốc Gia</h2>
         
         <div className="flex flex-wrap items-center gap-4 bg-slate-800 px-4 py-3 rounded-lg border border-slate-700 w-full mb-4">
            <button 
               onClick={onMix}
               className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-emerald-900/20"
            >
               <IconRefresh className="w-4 h-4" /> Trộn đề mới
            </button>
            <div className="w-px h-6 bg-slate-700 hidden md:block"></div>
            <div className="flex items-center gap-2">
               <label className="text-slate-300 text-sm font-semibold">Mẫu phiếu:</label>
               <select 
                  value={printTemplate} 
                  onChange={(e) => setPrintTemplate(e.target.value)}
                  className="bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-sm outline-none focus:border-blue-500"
               >
                  <option value="standard">Tiêu chuẩn</option>
                  <option value="hs_exam">THPT: Trắc nghiệm</option>
               </select>
            </div>
            <div className="w-px h-6 bg-slate-700 hidden md:block"></div>
            <div className="flex items-center gap-2">
               <label className="text-slate-300 text-sm font-semibold">Phong cách:</label>
               <select 
                  value={printStyle} 
                  onChange={(e) => setPrintStyle(e.target.value as any)}
                  className="bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-sm outline-none focus:border-blue-500"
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
            <div className="w-px h-6 bg-slate-700 hidden md:block"></div>
            <div className="flex items-center gap-2">
               <label className="text-slate-300 text-sm font-semibold">Số cột:</label>
               <select 
                  value={printColumns} 
                  onChange={(e) => setPrintColumns(Number(e.target.value))}
                  className="bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-sm outline-none focus:border-blue-500"
               >
                  <option value={1}>1 Cột</option>
                  <option value={2}>2 Cột</option>
               </select>
            </div>
            <div className="w-px h-6 bg-slate-700 hidden md:block"></div>
            <div className="flex items-center gap-2">
               <label className="text-slate-300 text-sm font-semibold">Cỡ chữ:</label>
               <input 
                  type="number" 
                  value={examSettings.fontSize || 12} 
                  onChange={(e) => onUpdateSettings({ fontSize: parseInt(e.target.value) || 12 })}
                  className="bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-sm w-12 outline-none focus:border-blue-500"
               />
            </div>
            <div className="w-px h-6 bg-slate-700 hidden md:block"></div>
            <div className="flex items-center gap-2">
               <label className="text-slate-300 text-sm font-semibold">Giãn dòng:</label>
               <input 
                  type="number" 
                  step="0.1"
                  value={examSettings.lineSpacing || 1.5} 
                  onChange={(e) => onUpdateSettings({ lineSpacing: parseFloat(e.target.value) || 1.5 })}
                  className="bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-sm w-14 outline-none focus:border-blue-500"
               />
            </div>
            <div className="w-px h-6 bg-slate-700 hidden md:block"></div>
            <div className="flex items-center gap-2">
               <label className="text-slate-300 text-sm font-semibold">Font:</label>
               <select 
                  value={printFont} 
                  onChange={(e) => setPrintFont(e.target.value)}
                  className="bg-slate-900 text-white border border-slate-600 rounded px-2 py-1 text-sm outline-none focus:border-blue-500"
               >
                  <option value="font-roboto">Roboto</option>
                  <option value="font-opensans">Open Sans</option>
                  <option value="font-montserrat">Montserrat</option>
                  <option value="font-times">Times New Roman</option>
                  <option value="font-nunito">Nunito</option>
                  <option value="font-lora">Lora</option>
                  <option value="font-merriweather">Merriweather</option>
               </select>
            </div>
            <div className="w-px h-6 bg-slate-700 hidden md:block"></div>
            <div className="flex items-center gap-2">
               <label className="text-slate-300 text-sm font-semibold">Dòng kẻ:</label>
               <input 
                  type="checkbox" 
                  checked={printWritingLines} 
                  onChange={(e) => setPrintWritingLines(e.target.checked)}
                  className="w-4 h-4 cursor-pointer"
               />
            </div>
            <div className="w-px h-6 bg-slate-700"></div>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setPrintShowSolutions(!printShowSolutions)}>
               <input type="checkbox" checked={printShowSolutions} readOnly className="w-4 h-4 cursor-pointer" />
               <span className="text-slate-300 text-sm font-semibold select-none">In lời giải riêng</span>
            </div>
         </div>

         <div className="flex gap-4 shrink-0">
            <button 
              onClick={exportToWord}
              disabled={isExporting}
              className={`px-6 py-2 ${isExporting ? 'bg-slate-600' : 'bg-emerald-700 hover:bg-emerald-600'} text-white rounded-lg font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-all`}
            >
              {isExporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Đang xuất...
                </>
              ) : (
                <>
                  <IconFile /> Xuất Word (.docx)
                </>
              )}
            </button>
            <button 
              onClick={downloadAnswerKey}
              className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
            >
              <IconFile /> Tải Đáp Án (Excel)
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
              <IconPrint /> In Đề Thi
            </button>
            <button onClick={onClose} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-all"><IconX /> Đóng</button>
         </div>
      </div>

      {versionsToRender.map((vData, vIdx) => (
        <div 
          key={vIdx}
          className={`mx-auto mt-2 bg-white text-black ${containerPadding} print:p-0 shadow-2xl print:shadow-none w-[210mm] min-h-[297mm] print:w-full print:max-w-full print:min-h-0 print:m-0 box-border print:block print-content-container relative ${printFont} ${lineSpacingClass} ${vIdx > 0 ? 'print:break-before-page mt-10' : ''}`}
          style={{ ...customFontSize, ...customLineHeight }}
        >
           
           {(printTemplate === 'eco_compact' || printTemplate === 'eco_spaced') ? (
             <div className="flex justify-between items-start border-b border-black pb-1 mb-2 text-[10pt]">
               <div className="text-left">
                 <div className="font-bold uppercase">{examSettings.school || 'SỞ GD&ĐT'}</div>
                 <div className="font-bold uppercase">Môn: {examSettings.subject || 'TOÁN'}</div>
               </div>
               <div className="text-center">
                 <div className="font-bold uppercase">{examSettings.title || 'ĐỀ THI THỬ'}</div>
                 <div className="text-[8pt] italic">Thời gian: {examSettings.time || '90p'}</div>
               </div>
               <div className="text-right">
                 <div className="font-bold">Họ tên: .................... SBD: ........... Mã đề: {vData.code || '101'}</div>
                 {examSettings.showDocCode && <div className="font-mono font-bold text-xs mt-1">Mã: {docCode}</div>}
               </div>
             </div>
           ) : (
             <>
               {examSettings.showDocCode && (
                 <div className="absolute top-4 right-4 font-mono font-bold text-xs border-2 border-black px-2 py-1">
                   Mã: {docCode}
                 </div>
               )}
               <div className={styles.header}>
                  <div className="text-center w-1/2">
                     <div className="font-bold uppercase text-sm">{examSettings.school || 'SỞ GIÁO DỤC VÀ ĐÀO TẠO'}</div>
                     <div className="font-bold uppercase text-sm border-b border-black inline-block pb-1">{examSettings.examType || 'ĐỀ THI CHÍNH THỨC'}</div>
                  </div>
                  <div className="text-center w-1/2">
                     <div className="font-bold uppercase text-sm">{examSettings.title || 'KỲ THI TỐT NGHIỆP TRUNG HỌC PHỔ THÔNG'}</div>
                     <div className="font-bold text-sm">{examSettings.subtitle || 'Năm học: 2025 - 2026'}</div>
                     <div className="font-bold uppercase text-sm">Môn: {examSettings.subject || 'TOÁN'}</div>
                     <div className="text-xs italic">Thời gian làm bài: {examSettings.time || '90 phút'}</div>
                  </div>
               </div>

               <div className={`${spacing.infoBoxMb} border border-black p-2 text-sm mt-4`}>
                  <div className="flex gap-4 items-center">
                     <span className="font-bold">Họ và tên:</span>
                     <div className="border-b border-dotted border-black flex-1"></div>
                     <span className="font-bold ml-4">SBD:</span>
                     <div className="border-b border-dotted border-black w-24"></div>
                     <span className="font-bold ml-4">Mã đề thi:</span>
                     <div className="border border-black px-3 py-0.5 font-bold">{vData.code || '101'}</div>
                  </div>
               </div>
             </>
           )}

           {vData.part1.length > 0 && renderPart1(vData)}
           {vData.part2.length > 0 && renderPart2(vData)}
           {vData.part3.length > 0 && renderPart3(vData)}

           <div className="flex justify-between items-center mt-10 font-bold italic pt-4 text-xs">
              <div>Mã đề: {vData.code || '101'}</div>
              <div>--- HẾT ---</div>
              <div className="page-number-circle relative inline-block w-6 h-6 border border-black rounded-full text-center leading-6 not-italic"></div>
           </div>
        </div>
      ))}

      {printShowSolutions && versionsToRender.map((vData, vIdx) => (
        <div 
          key={`sol-v-${vIdx}`}
          className={`mx-auto mt-8 bg-white text-black p-[20mm] print:p-0 shadow-2xl print:shadow-none w-[210mm] min-h-[297mm] print:w-full print:max-w-full print:min-h-0 print:m-0 box-border print:block print-content-container relative ${printFont} break-before-page`}
        >
          <div className={styles.header}>
            <h1 className={styles.title}>HƯỚNG DẪN GIẢI CHI TIẾT</h1>
            <p className="italic text-sm mt-2">Kỳ thi: {examSettings.title} - Mã đề: {vData.code}</p>
          </div>

          <div className="space-y-8">
            {vData.part1.length > 0 && (
              <div>
                <h3 className="font-bold mb-4">Phần I</h3>
                <div className="grid grid-cols-1 gap-4">
                  {vData.part1.map((q, idx) => (
                    <div key={`sol-p1-${idx}`} className="print-break-inside-avoid">
                      <div className="font-bold">Câu {idx + 1}: <span className="text-green-600">Đáp án: {q.a}</span></div>
                      {q.explanation && <div className="pl-4 border-l-2 border-slate-200 mt-1 text-sm"><MathText text={q.explanation} /></div>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {vData.part2.length > 0 && (
              <div>
                <h3 className="font-bold mb-4">Phần II</h3>
                <div className="grid grid-cols-1 gap-6">
                  {vData.part2.map((q, idx) => (
                    <div key={`sol-p2-${idx}`} className="print-break-inside-avoid">
                      <div className="font-bold">Câu {idx + 1}: <span className="text-green-600">Đáp án: {q.a}</span></div>
                      {q.explanation && <div className="pl-4 border-l-2 border-slate-200 mt-1 text-sm"><MathText text={q.explanation} /></div>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {vData.part3.length > 0 && (
              <div>
                <h3 className="font-bold mb-4">Phần III</h3>
                <div className="grid grid-cols-1 gap-4">
                  {vData.part3.map((q, idx) => (
                    <div key={`sol-p3-${idx}`} className="print-break-inside-avoid">
                      <div className="font-bold">Câu {idx + 1}: <span className="text-green-600">Đáp án: {q.a}</span></div>
                      {q.explanation && <div className="pl-4 border-l-2 border-slate-200 mt-1 text-sm"><MathText text={q.explanation} /></div>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="page-number-circle"></div>
        </div>
      ))}
    </div>
  );
};
