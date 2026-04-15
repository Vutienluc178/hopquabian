/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { IconX, IconLightbulb, IconPrint, IconSettings } from '../Icons';
import { AppSettings, ExamSettings as ExamSettingsType } from '../../types';

interface ExamSettingsProps {
  show: boolean;
  localSettings: AppSettings;
  onClose: () => void;
  onUpdateSetting: (field: keyof AppSettings, value: any) => void;
  onPreviewExam: () => void;
  isExamLoading: boolean;
}

export const ExamSettings: React.FC<ExamSettingsProps> = ({
  show,
  localSettings,
  onClose,
  onUpdateSetting,
  onPreviewExam,
  isExamLoading
}) => {
  if (!show) return null;

  const exam = localSettings.exam;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 border-2 border-emerald-500/30 rounded-3xl w-full max-w-4xl shadow-2xl flex flex-col h-[90vh]">
        <div className="p-6 border-b border-slate-800 flex justify-between items-start bg-slate-950 shrink-0">
          <div className="flex flex-col">
            <h3 className="text-3xl font-bold text-emerald-400 flex items-center gap-3"><IconPrint /> Cấu Hình Đề Thi THPT</h3>
            <p className="text-slate-400 text-sm mt-2">Tạo đề thi trắc nghiệm chuẩn cấu hình 2025</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 bg-slate-800 rounded-full transition-colors"><IconX /></button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scroll p-6 md:p-8">
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <h4 className="text-xl font-semibold text-emerald-400 uppercase tracking-wider">Tạo Đề Thi THPT Quốc Gia</h4>
              <div className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-lg border border-slate-700">
                <span className="text-xs text-slate-400 font-bold">Chế độ trộn:</span>
                <select 
                  value={exam.mixMode || 'random'} 
                  onChange={e => onUpdateSetting('exam', { ...exam, mixMode: e.target.value as any })}
                  className="bg-transparent text-emerald-400 text-xs font-bold outline-none cursor-pointer"
                >
                  <option value="random">Ngẫu nhiên (N từ M)</option>
                  <option value="fixed">Cố định (N câu đầu)</option>
                </select>
              </div>
            </div>

            <div className="bg-emerald-900/10 border border-emerald-800/30 rounded-xl p-4">
              <h5 className="text-emerald-400 font-bold text-sm mb-2 flex items-center gap-2">
                <IconLightbulb /> Hướng dẫn định dạng Google Sheet
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[10px] text-slate-400 leading-relaxed">
                <div className="bg-slate-900/50 p-2 rounded border border-slate-800">
                  <p className="text-emerald-300 font-bold mb-1 underline">Phần I (ABCD):</p>
                  <p>• Cột A: Câu hỏi</p>
                  <p>• Cột B: Đáp án ĐÚNG</p>
                  <p>• Cột C, D, E: 3 đáp án SAI</p>
                </div>
                <div className="bg-slate-900/50 p-2 rounded border border-slate-800">
                  <p className="text-emerald-300 font-bold mb-1 underline">Phần II (Đúng/Sai):</p>
                  <p>• Cột A: Câu hỏi chung</p>
                  <p>• Cột B, C, D, E: 4 ý a, b, c, d</p>
                  <p>• Cột F: Đáp án (VD: DSDS)</p>
                </div>
                <div className="bg-slate-900/50 p-2 rounded border border-slate-800">
                  <p className="text-emerald-300 font-bold mb-1 underline">Phần III (Trả lời ngắn):</p>
                  <p>• Cột A: Câu hỏi</p>
                  <p>• Cột B: Đáp số</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <label className="block text-sm font-medium text-slate-400 mb-2">Thông tin chung đề thi</label>
                <div className="grid grid-cols-1 gap-3">
                  <input 
                    type="text" 
                    value={exam.title} 
                    onChange={e => onUpdateSetting('exam', { ...exam, title: e.target.value })} 
                    placeholder="Tiêu đề (VD: KỲ THI TỐT NGHIỆP TRUNG HỌC PHỔ THÔNG)" 
                    className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500" 
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      value={exam.subtitle || ''} 
                      onChange={e => onUpdateSetting('exam', { ...exam, subtitle: e.target.value })} 
                      placeholder="Tiêu đề phụ (VD: Năm học: 2025 - 2026)" 
                      className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500" 
                    />
                    <input 
                      type="text" 
                      value={exam.examType || ''} 
                      onChange={e => onUpdateSetting('exam', { ...exam, examType: e.target.value })} 
                      placeholder="Loại đề (VD: ĐỀ THI CHÍNH THỨC)" 
                      className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] text-slate-500 font-bold uppercase">Số lượng đề:</label>
                      <input 
                        type="number" 
                        value={exam.numVersions || 1} 
                        onChange={e => onUpdateSetting('exam', { ...exam, numVersions: parseInt(e.target.value) || 1 })} 
                        className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500" 
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] text-slate-500 font-bold uppercase">Mã đề bắt đầu:</label>
                      <input 
                        type="number" 
                        value={exam.startCode || 101} 
                        onChange={e => onUpdateSetting('exam', { ...exam, startCode: parseInt(e.target.value) || 101 })} 
                        className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500" 
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      value={exam.school} 
                      onChange={e => onUpdateSetting('exam', { ...exam, school: e.target.value })} 
                      placeholder="Trường/Sở GD" 
                      className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500" 
                    />
                    <input 
                      type="text" 
                      value={exam.subject} 
                      onChange={e => onUpdateSetting('exam', { ...exam, subject: e.target.value })} 
                      placeholder="Môn thi" 
                      className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500" 
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Phần I: Trắc nghiệm 4 phương án (ABCD)</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={exam.part1Url} 
                      onChange={e => onUpdateSetting('exam', { ...exam, part1Url: e.target.value })} 
                      placeholder="Link Google Sheet Phần I..." 
                      className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500" 
                    />
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-slate-500">Lấy:</span>
                      <input 
                        type="number" 
                        value={exam.part1Limit || 0} 
                        onChange={e => onUpdateSetting('exam', { ...exam, part1Limit: parseInt(e.target.value) || 0 })} 
                        className="w-12 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-xs text-white text-center"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Phần II: Trắc nghiệm Đúng/Sai (abcd)</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={exam.part2Url} 
                      onChange={e => onUpdateSetting('exam', { ...exam, part2Url: e.target.value })} 
                      placeholder="Link Google Sheet Phần II..." 
                      className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500" 
                    />
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-slate-500">Lấy:</span>
                      <input 
                        type="number" 
                        value={exam.part2Limit || 0} 
                        onChange={e => onUpdateSetting('exam', { ...exam, part2Limit: parseInt(e.target.value) || 0 })} 
                        className="w-12 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-xs text-white text-center"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Phần III: Trắc nghiệm Trả lời ngắn</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={exam.part3Url} 
                      onChange={e => onUpdateSetting('exam', { ...exam, part3Url: e.target.value })} 
                      placeholder="Link Google Sheet Phần III..." 
                      className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500" 
                    />
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-slate-500">Lấy:</span>
                      <input 
                        type="number" 
                        value={exam.part3Limit || 0} 
                        onChange={e => onUpdateSetting('exam', { ...exam, part3Limit: parseInt(e.target.value) || 0 })} 
                        className="w-12 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-xs text-white text-center"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Mẫu phiếu</label>
                  <select 
                    value={exam.template} 
                    onChange={e => onUpdateSetting('exam', { ...exam, template: e.target.value })} 
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500"
                  >
                    <option value="standard">Tiêu chuẩn</option>
                    <option value="modern">Hiện đại</option>
                    <option value="eco_compact">Tiết kiệm (Compact)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Font chữ</label>
                  <select 
                    value={exam.font} 
                    onChange={e => onUpdateSetting('exam', { ...exam, font: e.target.value })} 
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500"
                  >
                    <option value="font-roboto">Roboto</option>
                    <option value="font-opensans">Open Sans</option>
                    <option value="font-montserrat">Montserrat</option>
                    <option value="font-times">Times New Roman</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={exam.showDocCode || false} 
                    onChange={e => onUpdateSetting('exam', { ...exam, showDocCode: e.target.checked })} 
                    className="w-4 h-4 accent-emerald-500" 
                  />
                  <span className="text-slate-300 text-sm font-semibold group-hover:text-white transition-colors">In mã tài liệu (6 số)</span>
                </label>
              </div>

              <button 
                onClick={onPreviewExam}
                disabled={isExamLoading}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isExamLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Đang tải dữ liệu...
                  </>
                ) : (
                  <>
                    <IconPrint /> Xem trước & In Đề Thi THPT
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
