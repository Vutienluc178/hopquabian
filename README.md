# Vòng Quay Học Tập Tích Cực - Thầy Lực

Ứng dụng hỗ trợ giảng dạy với vòng quay ngẫu nhiên, câu hỏi ôn tập và hệ thống thưởng phạt kịch tính.

## 🚀 Hướng dẫn triển khai lên Vercel

Để đưa ứng dụng này lên GitHub và triển khai trên Vercel, bạn hãy làm theo các bước sau:

### 1. Đưa mã nguồn lên GitHub
1. Trong giao diện **AI Studio Build**, nhấn vào biểu tượng **Settings** (hình bánh răng) ở góc trên bên phải.
2. Chọn **Export to GitHub**.
3. Kết nối tài khoản GitHub của bạn và chọn repository để đẩy mã nguồn lên.

### 2. Triển khai lên Vercel
1. Truy cập [Vercel.com](https://vercel.com) và đăng nhập bằng tài khoản GitHub.
2. Nhấn **Add New** -> **Project**.
3. Tìm và chọn repository bạn vừa export từ AI Studio.
4. Vercel sẽ tự động nhận diện đây là dự án **Vite**.
5. **Quan trọng (Nếu có sử dụng Gemini API):**
   - Trong phần **Environment Variables**, hãy thêm biến `GEMINI_API_KEY` với giá trị là API Key của bạn.
6. Nhấn **Deploy**.

## 🛠 Công nghệ sử dụng
- **React 19** + **Vite**
- **Tailwind CSS 4**
- **Framer Motion** (Animation)
- **Canvas Confetti** (Hiệu ứng pháo hoa)
- **MathJax** (Hiển thị công thức toán học)

## 📦 Cài đặt cục bộ (Local Development)
Nếu bạn muốn chạy ứng dụng trên máy tính cá nhân:
```bash
# Cài đặt dependencies
npm install

# Chạy môi trường phát triển
npm run dev

# Xây dựng bản production
npm run build
```

---
Thiết kế bởi **AI Studio Build** cho **Thầy Lực**.
