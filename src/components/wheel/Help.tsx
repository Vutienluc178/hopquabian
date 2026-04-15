/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { IconHelp, IconX, IconLightbulb } from '../Icons';

interface HelpProps {
  show: boolean;
  onClose: () => void;
}

export const Help: React.FC<HelpProps> = ({ show, onClose }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 lg:p-8 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-slate-900 border-2 border-slate-700 rounded-3xl w-full max-w-4xl shadow-2xl flex flex-col max-h-[90vh]">
         <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950 shrink-0">
             <h3 className="text-2xl font-bold text-emerald-400 flex items-center gap-3"><IconHelp /> Cẩm Nang & Mẹo Dạy Học</h3>
             <button onClick={onClose} className="text-slate-400 hover:text-white p-2 bg-slate-800 rounded-full transition-colors"><IconX /></button>
         </div>
         <div className="p-6 md:p-10 overflow-y-auto custom-scroll space-y-10">
             <section>
                <h4 className="text-xl font-bold text-white mb-4 border-l-4 border-blue-500 pl-3">📖 Hướng Dẫn Sử Dụng</h4>
                <ul className="space-y-4 text-slate-300">
                   <li className="flex gap-3"><div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 font-bold text-sm">1</div> <span><strong>Chuẩn bị Bài học:</strong> Vào <b>Cài đặt</b>, nhập tổng số học sinh. Nếu muốn dùng bộ câu hỏi riêng, dán ID của Google Sheet vào.</span></li>
                   <li className="flex gap-3"><div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 font-bold text-sm">2</div> 
                      <div className="flex flex-col gap-1">
                        <span><strong>Cấu trúc Google Sheet:</strong> Bảng cần có quyền <em>"Bất kỳ ai có liên kết"</em>.</span>
                        <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50 text-sm mt-1">
                          <div className="grid grid-cols-[80px_1fr] gap-1"><span className="text-blue-400 font-bold">Cột A (1):</span> <span>Nội dung câu hỏi.</span></div>
                          <div className="grid grid-cols-[80px_1fr] gap-1"><span className="text-blue-400 font-bold">Cột B (2):</span> <span>Đáp án.</span></div>
                          <div className="grid grid-cols-[80px_1fr] gap-1"><span className="text-blue-400 font-bold">Cột C (3):</span> <span>Link ảnh (URL hình ảnh).</span></div>
                          <div className="grid grid-cols-[80px_1fr] gap-1"><span className="text-blue-400 font-bold">Cột D (4):</span> <span>Gợi ý giải (hiện bóng đèn).</span></div>
                          <div className="grid grid-cols-[80px_1fr] gap-1"><span className="text-blue-400 font-bold">Cột E (5):</span> <span>Phụ đề/Thông tin thêm.</span></div>
                        </div>
                        <span className="text-xs text-slate-400 italic mt-1">* Tất cả các cột văn bản đều hỗ trợ gõ công thức Toán học `$...$`.</span>
                      </div>
                   </li>
                   <li className="flex gap-3"><div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 font-bold text-sm">3</div> <span><strong>Quay Số:</strong> Ở màn hình chính, chọn Chế độ quay và bấm <b>Quay Số</b> để chọn ngẫu nhiên 1 bạn học sinh trả lời câu hỏi.</span></li>
                   <li className="flex gap-3"><div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 font-bold text-sm">4</div> <span><strong>Thưởng & Phạt:</strong> Sử dụng 2 nút <b>Phần Thưởng</b> và <b>Hình Phạt</b> trên thanh công cụ để tăng tương tác.</span></li>
                   <li className="flex gap-3"><div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 font-bold text-sm">5</div> <span><strong>In Phiếu Bằng Cài Đặt:</strong> Có thể vào Cài đặt để tạo và In ngay một <b>Phiếu Học Tập A4</b> tự động dựa vào sheet vừa nhập.</span></li>
                </ul>
             </section>
             <section>
                <h4 className="text-xl font-bold text-white mb-4 border-l-4 border-yellow-500 pl-3">💡 5 Mẹo Tối Ưu Hóa Tiết Học</h4>
                <div className="grid gap-4">
                   <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                      <h5 className="font-bold text-yellow-400 mb-1">1. "Cú Lừa" Hoàn Hảo</h5>
                      <p className="text-slate-300 text-sm">Sử dụng chế độ quay <em>"7. Cú lừa"</em>. Vòng quay sẽ giả vờ dừng lại ở 1 bạn, dừng khoảng 0.5s rồi đột ngột vút đi quay tiếp. Đây là chiêu trò tạo sự thót tim cực độ cho học sinh.</p>
                   </div>
                   <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                      <h5 className="font-bold text-yellow-400 mb-1">2. Cá Nhân Hóa Cùng Học Sinh</h5>
                      <p className="text-slate-300 text-sm">Đầu năm học, hãy mở mục <b>Cài đặt Thưởng/Phạt</b> và cùng cả lớp thảo luận thống nhất các hình phạt hay phần quà. Việc để học sinh tự chốt luật chơi sẽ khiến các em tự giác tuân thủ hơn.</p>
                   </div>
                   <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                      <h5 className="font-bold text-yellow-400 mb-1">3. Phao Cứu Sinh (Gợi ý)</h5>
                      <p className="text-slate-300 text-sm">Khi một học sinh bốc trúng câu hỏi khó và đứng hình, hãy nhấp vào <b>Icon Bóng đèn</b> góc trái để bung ra gợi ý (Cột D). Điều này giúp khích lệ tư duy học sinh một cách nhẹ nhàng.</p>
                   </div>
                   <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                      <h5 className="font-bold text-yellow-400 mb-1">4. Vinh Danh Bằng Bảng Tổng Kết</h5>
                      <p className="text-slate-300 text-sm">Cuối tiết học, hãy mở <b>Bảng Tổng Kết</b> và bấm "Xuất Ảnh". Thầy có thể gửi bức ảnh này vào nhóm Zalo của Lớp để vinh danh những bạn tích cực lên bảng.</p>
                   </div>
                   <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                      <h5 className="font-bold text-yellow-400 mb-1">5. Tận Dụng Tính Năng Trọng Số (Tỷ lệ)</h5>
                      <p className="text-slate-300 text-sm">Trong phần Cài đặt Hình Phạt, hãy để 1 ô <em>"Cộng 10 điểm (Quà ẩn)"</em> với tỷ lệ cực thấp (Ví dụ: Trọng số 1). Học sinh dù bốc trúng Hình Phạt nhưng vẫn có hy vọng mong manh trúng được Quà.</p>
                   </div>
                </div>
             </section>
         </div>
         <div className="p-6 border-t border-slate-800 bg-slate-900 text-center shrink-0">
             <button onClick={onClose} className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-full transition-colors">Đã Hiểu</button>
         </div>
      </div>
    </div>
  );
};
