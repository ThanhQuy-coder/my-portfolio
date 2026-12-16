---
name: add-case-study
description: >-
  Quy trình chuẩn để thêm hoặc cập nhật một dự án Architecture Case Study trong DevPortfolio (chuẩn bị metadata, tóm tắt vấn đề/kiến trúc/kết quả, tối ưu ảnh, kiểm tra link và responsive, cập nhật test và tài liệu). Dùng khi người dùng yêu cầu thêm hoặc chỉnh sửa dự án Case Study.
---

# Quy trình thêm Architecture Case Study mới

## Khi nào sử dụng

Áp dụng khi bổ sung dự án mới vào danh sách Case Study hoặc thay thế dữ liệu mẫu bằng dự án thực tế cho nhà tuyển dụng và Tech Lead.

## Các bước thực hiện

1. **Chuẩn bị & kiểm tra metadata:**
   - Đối chiếu schema `ProjectCaseStudy` tại `src/features/projects/types.ts` (`id`, `slug`, `title`, `summary`, `role`, `year`, `status`, `tags`, `highlights`, `repoUrl`, `liveUrl`, `featured`).
   - Xác nhận với owner mọi thông tin thật (tên hệ thống, năm, vai trò, link repo/live, số liệu thực tế). Phần nào chưa có thì đánh dấu `TODO(owner)`, không bịa đặt.
2. **Chuẩn hóa nội dung theo khung Architecture Case Study:**
   - **Vấn đề (Problem / Context):** Bài toán hệ thống, tải/quy mô hoặc ràng buộc kỹ thuật ban đầu.
   - **Kiến trúc & Quyết định (Architecture & Trade-offs):** Thành phần chính, luồng dữ liệu, lý do chọn công nghệ/pattern.
   - **Kết quả (Impact / Outcome):** Cải thiện đo lường được hoặc bài học kỹ thuật cốt lõi (tóm gọn trong `summary` và `highlights`).
3. **Tối ưu tài sản ảnh (nếu có sơ đồ kiến trúc / ảnh minh họa):**
   - Dùng định dạng nhẹ (`.webp`, `.avif` hoặc `.svg` cho sơ đồ kiến trúc), nén dung lượng hợp lý và kiểm tra kích thước hiển thị.
   - Luôn khai báo `alt` text mô tả nội dung kỹ thuật của sơ đồ/ảnh; tuyệt đối không đưa thông tin nội bộ nhạy cảm vào ảnh.
4. **Cập nhật dữ liệu dự án:**
   - Thêm/cập nhật entry trong `src/features/projects/data/mock-projects.ts` (hoặc file dữ liệu chính thức khi đã thay thế mock).
   - Đảm bảo `id` và `slug` là duy nhất và dùng `kebab-case`.
5. **Kiểm tra hiển thị, link & responsive:**
   - Kiểm tra mọi `repoUrl`/`liveUrl` hợp lệ (không để link hỏng hoặc placeholder giả là link thật).
   - Kiểm tra hiển thị card/trang trên màn hình mobile và desktop, đảm bảo heading đúng cấp và badge/tag không tràn layout.
6. **Cập nhật test:**
   - Cập nhật hoặc bổ sung test trong `src/features/projects/` và/hoặc `src/app/App.test.tsx` để xác minh dữ liệu mới render đúng và không gãy smoke test.
7. **Xác minh & cập nhật tài liệu:**
   - Chạy `npm run lint`, `npm run format:check`, `npm test -- --run`, `npm run build` (tất cả phải pass).
   - Cập nhật `docs/TASKS.md` và ghi mục vào `CHANGELOG.md` (`[Unreleased]`).
