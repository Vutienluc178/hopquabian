/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  IconSettings, IconX, IconTrash, IconPlus, IconFile, 
  IconFolder, IconLightbulb, IconPrint, IconSave, IconEye, IconChevronRight, IconChevronLeft
} from '../Icons';
import { AppSettings, RewardPenaltyItem, SavedSheet, LessonConfig } from '../../types';
import { GRADES } from '../../constants';

interface SettingsProps {
  show: boolean;
  onClose: () => void;
  localSettings: AppSettings;
  settingsTab: 'general' | 'rewards' | 'penalties';
  onTabChange: (tab: 'general' | 'rewards' | 'penalties') => void;
  savedSheets: SavedSheet[];
  expandedGrades: Record<number, boolean>;
  saveForm: { name: string; grade: number };
  onUpdateSetting: (field: string, value: any) => void;
  onUpdateItem: (type: 'rewards' | 'penalties', index: number, field: keyof RewardPenaltyItem, value: any) => void;
  onAddItem: (type: 'rewards' | 'penalties') => void;
  onRemoveItem: (type: 'rewards' | 'penalties', index: number) => void;
  onAddLesson: () => void;
  onRemoveLesson: (index: number) => void;
  onUpdateLesson: (index: number, field: string, value: any) => void;
  onAddSuggestedReward: (item: RewardPenaltyItem) => void;
  onApply: () => void;
  onSaveToLibrary: () => void;
  onDeleteSavedSheet: (id: string) => void;
  onLoadSavedSheet: (id: string) => void;
  onPreviewSheet: (id: string) => void;
  previewQuestions: any[] | null;
  isPreviewLoading: boolean;
  onToggleGrade: (grade: number) => void;
  onUpdateSaveForm: (field: string, value: any) => void;
  onOpenPrint?: () => void;
  onPrintLesson?: (url: string) => void;
  onCombineAndPrint: () => void;
}

const SUGGESTED_REWARDS: RewardPenaltyItem[] = [
  { id: '1', icon: '⭐', text: '10 Điểm miệng', weight: 1, color: '#fbbf24' },
  { id: '2', icon: '🍬', text: 'Một viên kẹo', weight: 3, color: '#f472b6' },
  { id: '3', icon: '🥤', text: 'Một ly trà sữa', weight: 0.5, color: '#60a5fa' },
  { id: '4', icon: '📝', text: 'Cộng 1 điểm kiểm tra', weight: 2, color: '#34d399' },
  { id: '5', icon: '🎁', text: 'Một phần quà bí mật', weight: 1, color: '#a78bfa' },
];

export const Settings: React.FC<SettingsProps> = ({
  show,
  onClose,
  localSettings,
  settingsTab,
  onTabChange,
  savedSheets,
  expandedGrades,
  saveForm,
  onUpdateSetting,
  onUpdateItem,
  onAddItem,
  onRemoveItem,
  onAddLesson,
  onRemoveLesson,
  onUpdateLesson,
  onAddSuggestedReward,
  onApply,
  onSaveToLibrary,
  onDeleteSavedSheet,
  onLoadSavedSheet,
  onPreviewSheet,
  previewQuestions,
  isPreviewLoading,
  onToggleGrade,
  onUpdateSaveForm,
  onOpenPrint,
  onPrintLesson,
  onCombineAndPrint
}) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 border-2 border-slate-700 rounded-3xl w-full max-w-6xl shadow-2xl flex flex-col h-[90vh]">
        <div className="p-6 border-b border-slate-800 flex justify-between items-start bg-slate-950 shrink-0">
          <div className="flex flex-col">
            <h3 className="text-3xl font-bold text-white flex items-center gap-3"><IconSettings /> Quản lý Bài Học & Cấu Hình</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 bg-slate-800 rounded-full transition-colors"><IconX /></button>
        </div>

        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2">
          <div className="border-r border-slate-800 flex flex-col min-h-0 h-full">
            <div className="flex bg-slate-950 border-b border-slate-800 px-8 pt-4 shrink-0">
               <button onClick={() => onTabChange('general')} className={`pb-3 px-4 font-bold text-lg transition-colors ${settingsTab === 'general' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-slate-500 hover:text-slate-300'}`}>Cài đặt chung</button>
               <button onClick={() => onTabChange('rewards')} className={`pb-3 px-4 font-bold text-lg transition-colors ${settingsTab === 'rewards' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-slate-500 hover:text-slate-300'}`}>Phần thưởng</button>
               <button onClick={() => onTabChange('penalties')} className={`pb-3 px-4 font-bold text-lg transition-colors ${settingsTab === 'penalties' ? 'text-red-400 border-b-2 border-red-400' : 'text-slate-500 hover:text-slate-300'}`}>Hình phạt</button>
            </div>
            
            <div className="p-6 md:p-8 overflow-y-auto custom-scroll flex-1">
              {settingsTab === 'general' && (
                 <div className="flex flex-col gap-6">
                    <div className="bg-blue-600/10 border border-blue-500/30 rounded-2xl p-6">
                      <h4 className="text-xl font-bold text-blue-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <IconLightbulb /> Chế độ bài học
                      </h4>
                      <div className="grid grid-cols-2 gap-4 p-1.5 bg-slate-900 rounded-2xl border border-slate-800">
                        <button 
                          onClick={() => onUpdateSetting('quizMode', false)}
                          className={`py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${!localSettings.quizMode ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                          <IconPlus /> Tự luận
                        </button>
                        <button 
                          onClick={() => onUpdateSetting('quizMode', true)}
                          className={`py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${localSettings.quizMode ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                          <IconFile /> Trắc nghiệm
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h4 className="text-lg font-bold text-white uppercase tracking-wider">Danh sách bài học</h4>
                        <div className="flex gap-2">
                           <button 
                             onClick={onCombineAndPrint}
                             disabled={!localSettings.lessons?.some(l => l.selectedForPrint)}
                             className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1 disabled:opacity-30"
                           >
                             <IconPrint /> Kết hợp & In PDF
                           </button>
                           {onOpenPrint && (
                             <button 
                               onClick={onOpenPrint}
                               className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                             >
                               <IconPrint /> In Bài Hiện Tại
                             </button>
                           )}
                           <button onClick={onAddLesson} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1">
                             <IconPlus /> Thêm bài
                           </button>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        {localSettings.lessons?.map((lesson, idx) => (
                          <div key={idx} className="bg-slate-800/50 border border-slate-700 p-4 rounded-2xl space-y-3 relative group">
                            <div className="flex items-center gap-3">
                              <input 
                                type="checkbox" 
                                checked={lesson.selectedForPrint || false} 
                                onChange={(e) => onUpdateLesson(idx, 'selectedForPrint', e.target.checked)}
                                className="w-4 h-4 rounded border-slate-600 bg-slate-900 text-emerald-500 focus:ring-emerald-500"
                                title="Chọn để in kết hợp"
                              />
                              <input 
                                type="text" 
                                value={lesson.name} 
                                onChange={(e) => onUpdateLesson(idx, 'name', e.target.value)}
                                placeholder="Tên bài (VD: Bài 1)..."
                                className="w-1/3 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white outline-none focus:border-blue-500"
                              />
                              <input 
                                type="text" 
                                value={lesson.chapter || ''} 
                                onChange={(e) => onUpdateLesson(idx, 'chapter', e.target.value)}
                                placeholder="Tên chương (VD: Chương V)..."
                                className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white outline-none focus:border-blue-500"
                              />
                              <button onClick={() => onRemoveLesson(idx)} className="p-2 text-slate-500 hover:text-red-400 transition-colors"><IconTrash /></button>
                            </div>
                            <div className="flex gap-2">
                              <input 
                                type="text" 
                                value={lesson.url} 
                                onChange={(e) => onUpdateLesson(idx, 'url', e.target.value)}
                                placeholder="Link Google Sheet hoặc ID..."
                                className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-xs text-slate-300 outline-none focus:border-blue-500"
                              />
                              <button 
                                onClick={() => onPreviewSheet(lesson.url)}
                                className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                              >
                                <IconEye /> Xem
                              </button>
                              {onPrintLesson && (
                                <button 
                                  onClick={() => onPrintLesson(lesson.url)}
                                  className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                                >
                                  <IconPrint /> In
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
                      <h4 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        <IconPrint /> Cấu hình in ấn
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Cỡ chữ: {localSettings.printSettings.fontSize}pt</label>
                          <input 
                            type="range" min="8" max="24" step="1"
                            value={localSettings.printSettings.fontSize}
                            onChange={e => onUpdateSetting('printSettings', { ...localSettings.printSettings, fontSize: parseInt(e.target.value) })}
                            className="w-full accent-blue-500"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Dòng kẻ: {localSettings.printSettings.linesPerQuestion}</label>
                          <input 
                            type="number" min="0" max="20"
                            value={localSettings.printSettings.linesPerQuestion}
                            onChange={e => onUpdateSetting('printSettings', { ...localSettings.printSettings, linesPerQuestion: parseInt(e.target.value) })}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Giãn dòng: {localSettings.printSettings.lineSpacing}</label>
                          <input 
                            type="range" min="1.0" max="2.5" step="0.1"
                            value={localSettings.printSettings.lineSpacing}
                            onChange={e => onUpdateSetting('printSettings', { ...localSettings.printSettings, lineSpacing: parseFloat(e.target.value) })}
                            className="w-full accent-blue-500"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Lề (mm): {localSettings.printSettings.margins}</label>
                          <input 
                            type="number" min="5" max="50"
                            value={localSettings.printSettings.margins}
                            onChange={e => onUpdateSetting('printSettings', { ...localSettings.printSettings, margins: parseInt(e.target.value) })}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <label className="flex items-center gap-2 cursor-pointer group">
                          <input 
                            type="checkbox" 
                            checked={localSettings.printSettings.showSolutions} 
                            onChange={e => onUpdateSetting('printSettings', { ...localSettings.printSettings, showSolutions: e.target.checked })} 
                            className="w-4 h-4 accent-blue-500" 
                          />
                          <span className="text-slate-300 text-sm font-semibold group-hover:text-white transition-colors">In lời giải</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer group">
                          <input 
                            type="checkbox" 
                            checked={localSettings.printSettings.fillInBlanks} 
                            onChange={e => onUpdateSetting('printSettings', { ...localSettings.printSettings, fillInBlanks: e.target.checked })} 
                            className="w-4 h-4 accent-blue-500" 
                          />
                          <span className="text-slate-300 text-sm font-semibold group-hover:text-white transition-colors">Để trống công thức</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer group">
                          <input 
                            type="checkbox" 
                            checked={localSettings.printSettings.showDocCode || false} 
                            onChange={e => onUpdateSetting('printSettings', { ...localSettings.printSettings, showDocCode: e.target.checked })} 
                            className="w-4 h-4 accent-blue-500" 
                          />
                          <span className="text-slate-300 text-sm font-semibold group-hover:text-white transition-colors">In mã tài liệu (6 số)</span>
                        </label>
                      </div>
                    </div>

                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
                      <h4 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                        <IconSave /> Lưu vào thư viện
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <input 
                          type="text" 
                          placeholder="Tên bài học để lưu..." 
                          value={saveForm.name}
                          onChange={e => onUpdateSaveForm('name', e.target.value)}
                          className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                        />
                        <select 
                          value={saveForm.grade}
                          onChange={e => onUpdateSaveForm('grade', parseInt(e.target.value))}
                          className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                        >
                          {GRADES.map(g => <option key={g} value={g}>Khối {g}</option>)}
                        </select>
                      </div>
                      <button onClick={onSaveToLibrary} className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2">
                        <IconSave /> Lưu bài học hiện tại
                      </button>
                    </div>
                 </div>
              )}

              {settingsTab === 'rewards' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xl font-bold text-yellow-400 uppercase tracking-wider">Danh sách phần thưởng</h4>
                    <button onClick={() => onAddItem('rewards')} className="p-2 bg-yellow-600/20 text-yellow-400 rounded-lg hover:bg-yellow-600/30 transition-all"><IconPlus /></button>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {localSettings.rewards.map((item, idx) => (
                      <div key={idx} className="flex gap-3 items-center bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                        <input type="text" value={item.icon} onChange={e => onUpdateItem('rewards', idx, 'icon', e.target.value)} className="w-12 bg-slate-900 border border-slate-700 rounded-lg p-2 text-center" />
                        <input type="text" value={item.text} onChange={e => onUpdateItem('rewards', idx, 'text', e.target.value)} className="flex-1 bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm" />
                        <input type="number" value={item.weight} onChange={e => onUpdateItem('rewards', idx, 'weight', parseFloat(e.target.value))} className="w-16 bg-slate-900 border border-slate-700 rounded-lg p-2 text-center text-sm" title="Tỷ lệ xuất hiện" />
                        <button onClick={() => onRemoveItem('rewards', idx)} className="text-slate-500 hover:text-red-400 p-2"><IconTrash /></button>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-slate-800">
                    <p className="text-xs font-bold text-slate-500 uppercase mb-3">Gợi ý nhanh:</p>
                    <div className="flex flex-wrap gap-2">
                      {SUGGESTED_REWARDS.map((item, idx) => (
                        <button key={idx} onClick={() => onAddSuggestedReward(item)} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-full text-xs text-slate-300 border border-slate-700 transition-all flex items-center gap-1">
                          <span>{item.icon}</span> {item.text}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {settingsTab === 'penalties' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xl font-bold text-red-400 uppercase tracking-wider">Danh sách hình phạt</h4>
                    <button onClick={() => onAddItem('penalties')} className="p-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 transition-all"><IconPlus /></button>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {localSettings.penalties.map((item, idx) => (
                      <div key={idx} className="flex gap-3 items-center bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                        <input type="text" value={item.icon} onChange={e => onUpdateItem('penalties', idx, 'icon', e.target.value)} className="w-12 bg-slate-900 border border-slate-700 rounded-lg p-2 text-center" />
                        <input type="text" value={item.text} onChange={e => onUpdateItem('penalties', idx, 'text', e.target.value)} className="flex-1 bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm" />
                        <input type="number" value={item.weight} onChange={e => onUpdateItem('penalties', idx, 'weight', parseFloat(e.target.value))} className="w-16 bg-slate-900 border border-slate-700 rounded-lg p-2 text-center text-sm" title="Tỷ lệ xuất hiện" />
                        <button onClick={() => onRemoveItem('penalties', idx)} className="text-slate-500 hover:text-red-400 p-2"><IconTrash /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-6 border-t border-slate-800 bg-slate-900 shrink-0">
               <button onClick={onApply} className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg hover:from-blue-500 hover:to-indigo-500 transition-colors shadow-lg">Áp Dụng Thay Đổi & Tải Bài</button>
            </div>
          </div>

          <div className="p-6 md:p-8 bg-slate-950/50 overflow-y-auto custom-scroll h-full relative">
            {isPreviewLoading && (
              <div className="absolute inset-0 bg-slate-950/80 z-10 flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                <p className="text-blue-400 font-bold animate-pulse">Đang tải dữ liệu...</p>
              </div>
            )}
            {previewQuestions ? (
              <div className="animate-in slide-in-from-right duration-300">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-xl font-semibold text-emerald-400 uppercase tracking-wider">Nội dung bài học ({previewQuestions.length} câu)</h4>
                  <button onClick={() => onPreviewSheet('')} className="text-slate-400 hover:text-white text-sm">Quay lại thư viện</button>
                </div>
                <div className="space-y-3">
                  {previewQuestions.map((q, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                      <div className="text-blue-400 font-bold text-sm mb-1">Câu {i + 1}:</div>
                      <div className="text-white mb-2">{q.q}</div>
                      <div className="text-emerald-400 text-sm italic">Đáp án: {q.a}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <h4 className="text-xl font-semibold text-yellow-400 mb-6 uppercase tracking-wider">Thư viện Bài Học (Lưu trữ)</h4>
                {savedSheets.length === 0 ? (
                  <div className="text-center text-slate-500 py-10 border-2 border-dashed border-slate-800 rounded-2xl">
                      <IconFolder isOpen={false} />
                      <p className="mt-4">Chưa có bài học nào được lưu.</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    {GRADES.map(grade => {
                        const sheetsInGrade = savedSheets.filter(s => s.grade === grade);
                        if (sheetsInGrade.length === 0) return null;
                        const isOpen = expandedGrades[grade];
                        return (
                          <div key={grade} className="bg-slate-800/40 rounded-xl border border-slate-700/50 overflow-hidden transition-all">
                              <button onClick={() => onToggleGrade(grade)} className={`w-full flex items-center gap-3 px-5 py-4 text-left font-bold transition-colors ${isOpen ? 'bg-slate-800 text-yellow-400' : 'hover:bg-slate-800 text-slate-300'}`}>
                                <IconFolder isOpen={isOpen} /> 
                                <span className="text-lg">Khối {grade}</span>
                                <span className="ml-auto text-xs bg-slate-900 px-2 py-1 rounded-full text-slate-400">{sheetsInGrade.length} bài</span>
                              </button>
                              {isOpen && (
                                <div className="p-3 bg-slate-900/50 flex flex-col gap-2">
                                    {sheetsInGrade.map(sheet => (
                                      <div key={sheet.id} className={`flex items-center justify-between p-3 rounded-lg border border-slate-700/50 transition-all ${localSettings.sheetId === sheet.id ? 'bg-blue-600/20 border-blue-500/50' : 'bg-slate-800 hover:bg-slate-700'}`}>
                                          <div className="flex items-center gap-3 flex-1 cursor-pointer" onClick={() => { onLoadSavedSheet(sheet.id); onPreviewSheet(sheet.id); }}>
                                            <div className={localSettings.sheetId === sheet.id ? 'text-blue-400' : 'text-slate-400'}><IconFile /></div>
                                            <div className="flex flex-col"><span className={`font-medium ${localSettings.sheetId === sheet.id ? 'text-blue-300' : 'text-slate-200'}`}>{sheet.name}</span></div>
                                          </div>
                                          <button onClick={() => onDeleteSavedSheet(sheet.id)} className="p-2 bg-slate-900 rounded-lg hover:bg-red-500/20 transition-colors ml-3" title="Xoá bài học này"><IconTrash /></button>
                                      </div>
                                    ))}
                                </div>
                              )}
                          </div>
                        );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
