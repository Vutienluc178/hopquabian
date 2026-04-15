/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RewardPenaltyItem } from './types';

export const GRADES = Array.from({ length: 12 }, (_, i) => (i + 1).toString());

export const MODES = [
  { id: 'random', name: 'Ngẫu nhiên tất cả' },
  { id: 'wheel', name: '1. Vòng quay ma thuật' },
  { id: 'flash', name: '2. Chớp nháy đổi màu' },
  { id: 'slot', name: '3. Cuộn số (Slot)' },
  { id: 'reveal', name: '4. Kịch tính (Hé lộ)' },
  { id: 'pulse', name: '5. Hồi hộp (Nhịp tim)' },
  { id: 'colorful', name: '6. Sắc màu bùng nổ' },
  { id: 'fakeout', name: '7. Cú lừa (Dừng & quay tiếp)' },
];

export const REWARD_BOXES = [
  { id: 1, icon: '🛡️', color: 'from-blue-500 to-indigo-700', name: 'Hộp Hiệp Sĩ' },
  { id: 2, icon: '🤴', color: 'from-amber-400 to-yellow-600', name: 'Hộp Hoàng Tử' },
  { id: 3, icon: '👸', color: 'from-pink-400 to-rose-500', name: 'Hộp Công Chúa' },
  { id: 4, icon: '🏰', color: 'from-slate-400 to-slate-600', name: 'Hộp Lâu Đài' },
  { id: 5, icon: '🦄', color: 'from-pink-300 to-purple-400', name: 'Kỳ Lân Thần' },
  { id: 6, icon: '🧚', color: 'from-teal-300 to-emerald-500', name: 'Tiên Nữ' },
  { id: 7, icon: '🦁', color: 'from-orange-400 to-yellow-500', name: 'Sư Tử Vàng' },
  { id: 8, icon: '💎', color: 'from-cyan-300 to-blue-500', name: 'Kim Cương' },
  { id: 9, icon: '🦅', color: 'from-amber-600 to-stone-700', name: 'Đại Bàng' },
  { id: 10, icon: '🌈', color: 'from-indigo-400 to-purple-600', name: 'Cầu Vồng' },
  { id: 11, icon: '🔥', color: 'from-red-500 to-orange-600', name: 'Phượng Hoàng' },
  { id: 12, icon: '🐉', color: 'from-emerald-500 to-green-700', name: 'Rồng Thần' },
];

export const PENALTY_BOXES = [
  { id: 1, icon: '🤺', color: 'from-slate-700 to-slate-900', name: 'Thử Thách Hiệp Sĩ' },
  { id: 2, icon: '🧙', color: 'from-purple-700 to-indigo-900', name: 'Lời Nguyền Phù Thủy' },
  { id: 3, icon: '🐉', color: 'from-emerald-700 to-teal-900', name: 'Hang Rồng Lửa' },
  { id: 4, icon: '🌋', color: 'from-red-800 to-stone-900', name: 'Núi Lửa Phun Trào' },
  { id: 5, icon: '👻', color: 'from-slate-600 to-slate-800', name: 'Bóng Ma' },
  { id: 6, icon: '👾', color: 'from-pink-800 to-purple-950', name: 'Quái Vật' },
  { id: 7, icon: '🦂', color: 'from-red-900 to-black', name: 'Bọ Cạp' },
  { id: 8, icon: '🌩️', color: 'from-blue-900 to-slate-950', name: 'Sấm Sét' },
  { id: 9, icon: '🕸️', color: 'from-stone-700 to-stone-900', name: 'Mạng Nhện' },
  { id: 10, icon: '🦇', color: 'from-slate-800 to-black', name: 'Dơi Đêm' },
  { id: 11, icon: '🕳️', color: 'from-gray-800 to-black', name: 'Hố Đen' },
  { id: 12, icon: '❄️', color: 'from-blue-800 to-cyan-950', name: 'Băng Giá' },
];

export const SUGGESTED_REWARDS = [
  { text: "FLEX ĐIỂM CỘNG (+2đ)", icon: "🎉", weight: 5 },
  { text: "BUFF SỨC MẠNH (+1đ)", icon: "💯", weight: 10 },
  { text: "VIBE CỰC CHILL (Nghe nhạc)", icon: "🎵", weight: 5 },
  { text: "TOP 1 LỚP (Cộng sao)", icon: "⭐", weight: 10 },
  { text: "IDOL GIỚI TRẺ (Chụp ảnh)", icon: "📸", weight: 5 },
  { text: "RICH KID (Kẹo/Bánh)", icon: "🍬", weight: 5 },
  { text: "THẺ MIỄN TỬ (Bỏ qua câu)", icon: "🛡️", weight: 2 },
  { text: "HÀO QUANG RỰC RỠ (Khen)", icon: "✨", weight: 5 },
  { text: "GÁNH TEAM (+Điểm tổ)", icon: "🤝", weight: 2 },
  { text: "CHECK-IN SANG CHẢNH (Chọn chỗ)", icon: "🪑", weight: 5 },
  { text: "SLAY QUÁ ĐI (Sticker)", icon: "🌈", weight: 5 },
  { text: "PRO PLAYER (Trợ giảng)", icon: "👑", weight: 2 },
];

export const DEFAULT_REWARDS: RewardPenaltyItem[] = [
  { id: 'r1', text: "FLEX ĐIỂM CỘNG (+2đ)", icon: "🛡️", color: "from-blue-400 to-indigo-600", weight: 10 },
  { id: 'r2', text: "BUFF SỨC MẠNH (+1đ)", icon: "💎", color: "from-cyan-400 to-blue-600", weight: 15 },
  { id: 'r3', text: "VIBE CỰC CHILL (Nghe nhạc)", icon: "🎵", color: "from-pink-400 to-rose-500", weight: 10 },
  { id: 'r4', text: "TOP 1 LỚP (Cộng sao)", icon: "⭐", color: "from-yellow-400 to-amber-600", weight: 5 },
  { id: 'r5', text: "IDOL GIỚI TRẺ (Chụp ảnh)", icon: "📸", color: "from-purple-400 to-indigo-500", weight: 5 },
  { id: 'r6', text: "RICH KID (Kẹo/Bánh)", icon: "🍬", color: "from-orange-400 to-yellow-500", weight: 10 },
  { id: 'r7', text: "THẺ MIỄN TỬ (Bỏ qua câu)", icon: "🛡️", color: "from-teal-400 to-emerald-500", weight: 5 },
  { id: 'r8', text: "HÀO QUANG RỰC RỠ (Khen)", icon: "✨", color: "from-indigo-400 to-purple-600", weight: 10 },
  { id: 'r9', text: "GÁNH TEAM (+Điểm tổ)", icon: "🤝", color: "from-emerald-400 to-teal-600", weight: 5 },
  { id: 'r10', text: "CHECK-IN SANG CHẢNH (Chọn chỗ)", icon: "🪑", color: "from-blue-300 to-indigo-500", weight: 5 },
  { id: 'r11', text: "SLAY QUÁ ĐI (Sticker)", icon: "🌈", color: "from-rose-400 to-pink-600", weight: 10 },
  { id: 'r12', text: "PRO PLAYER (Trợ giảng)", icon: "👑", color: "from-amber-500 to-orange-700", weight: 2 },
];

export const DEFAULT_PENALTIES: RewardPenaltyItem[] = [
  { id: 'p1', text: "LAG MẠNG (Đứng im 1p)", icon: "📶", color: "from-slate-600 to-slate-800", weight: 10 },
  { id: 'p2', text: "BAY MÀU (Mất lượt)", icon: "💨", color: "from-gray-700 to-gray-900", weight: 10 },
  { id: 'p3', text: "U LÀ TRỜI (Giải bài khó)", icon: "😱", color: "from-purple-800 to-black", weight: 10 },
  { id: 'p4', text: "MẮC CỠ QUÁ (Hát/Múa)", icon: "🎤", color: "from-pink-700 to-rose-900", weight: 5 },
  { id: 'p5', text: "GÉT GÔ (Làm thêm bài)", icon: "🏃", color: "from-red-700 to-red-900", weight: 15 },
  { id: 'p6', text: "XU CÀ NA (Trực nhật)", icon: "🧹", color: "from-amber-800 to-stone-900", weight: 10 },
  { id: 'p7', text: "ÉT Ô ÉT (Viết bài 2 lần)", icon: "🆘", color: "from-orange-700 to-red-800", weight: 10 },
  { id: 'p8', text: "DRAMA (Kể chuyện)", icon: "🎭", color: "from-indigo-800 to-blue-950", weight: 10 },
  { id: 'p9', text: "TỚI CÔNG CHUYỆN (Lên bảng)", icon: "📝", color: "from-emerald-800 to-green-950", weight: 10 },
  { id: 'p10', text: "OUT TRÌNH (Hỏi thêm 1 câu)", icon: "🧠", color: "from-blue-800 to-slate-900", weight: 10 },
  { id: 'p11', text: "HẾT NƯỚC CHẤM (Vẽ sơ đồ)", icon: "🎨", color: "from-teal-700 to-emerald-900", weight: 5 },
  { id: 'p12', text: "CHẰM KẼM (Chép phạt nhẹ)", icon: "😫", color: "from-stone-700 to-stone-900", weight: 5 },
];

export const MOTIVATIONAL_QUOTES = [
  "Học, học nữa, học mãi.",
  "Tiên học lễ, hậu học văn.",
  "Đi một ngày đàng, học một sàng khôn.",
  "Có công mài sắt, có ngày nên kim.",
  "Học thầy không tày học bạn.",
  "Ngọc không đánh bóng không thành khí, người không học không biết lý.",
  "Học hành vất vả, kết quả ngọt bùi.",
  "Luyện mãi thành tài, miệt mài tất giỏi.",
  "Tri thức là chìa khóa mở cửa tương lai.",
  "Học để biết, học để làm, học để chung sống, học để tự khẳng định mình.",
  "Một kho vàng không bằng một nang chữ.",
  "Học vấn do người siêng năng đạt được, tài sản do người tinh tế sở hữu.",
  "Đọc một cuốn sách đi một dặm đường.",
  "Muốn biết phải hỏi, muốn giỏi phải học.",
  "Đường đi khó, không khó vì lòng người ngại núi e sông.",
  "Học tập là hạt giống của kiến thức, kiến thức là hạt giống của hạnh phúc.",
  "Đầu tư vào tri thức đem lại lợi nhuận cao nhất.",
  "Học không biết chán, dạy người không biết mỏi.",
  "Không có tài sản nào quý bằng trí thông minh.",
  "Rễ của học tập thì đắng, nhưng quả của nó lại ngọt.",
  "Trẻ không học, già hối hận.",
  "Biển học mênh mông, lấy chuyên cần làm bến.",
  "Đọc sách hay cũng như trò chuyện với các bộ óc tuyệt vời nhất.",
  "Sách mở ra trước mắt tôi những chân trời mới.",
  "Ai làm chủ giáo dục, người đó làm chủ tương lai.",
  "Mỗi ngày học một điều hay, cả đời sẽ có một kho tàng.",
  "Kiến thức là báu vật mà kẻ trộm không thể lấy đi.",
  "Không học thì không biết, không làm thì không quen.",
  "Nếu bạn quyết tâm học, không ai có thể ngăn cản bạn.",
  "Kiến thức là đôi mắt của trái tim.",
  "Học tập là một việc làm suốt đời.",
  "Học tập là tài sản duy nhất không thể bị đánh cắp.",
  "Đọc sách cho tâm trí cũng như thể dục cho cơ thể.",
  "Không có gì có thể thay thế cho văn hóa đọc.",
  "Bản chất của tri thức là áp dụng nó khi đã sở hữu.",
  "Học vấn không có quê hương nhưng người học phải có Tổ quốc.",
  "Đường đời là chiếc thang không nấc chót, học tập là quyển sách không trang cuối.",
  "Học không chơi đánh rơi tuổi trẻ, chơi không học bán rẻ tương lai.",
  "Áp lực tạo nên kim cương.",
  "Học tập là con đường ngắn nhất để thoát nghèo.",
  "Đừng để sự lười biếng của hôm nay làm hối hận cho ngày mai.",
  "Sống là phải chất, học là phải nhất.",
  "Học hết mình, chơi nhiệt tình.",
  "Đỉnh cao của sự thông minh là biết mình đang giả ngu.",
  "Thanh xuân như một tách trà, học xong một tiết hết bà thanh xuân.",
  "Muốn ngồi ở vị trí không ai ngồi được, phải chịu cảm giác không ai chịu được.",
  "Đừng so sánh mình với bất kỳ ai, hãy so sánh mình với chính mình ngày hôm qua."
];

export const BACKGROUND_IMAGES = [
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80", 
  "https://images.unsplash.com/photo-1495344517868-8ebaf0a2044e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80", 
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80", 
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"  
];
