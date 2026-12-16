---
name: add-feature
description: >-
  Quy trình chuẩn để thêm một tính năng hoặc section mới vào DevPortfolio theo kiến trúc feature-based (type/schema, static data, UI component, tích hợp trang, unit test và cập nhật tài liệu). Dùng khi người dùng yêu cầu xây dựng một feature hoặc section mới.
---

# Quy trình thêm Feature / Section mới

## Khi nào sử dụng

Áp dụng khi cần thêm một section mới (ví dụ: Experience, Skills, Contact) hoặc một module tính năng mới vào `src/features/`.

## Các bước thực hiện

1. **Khảo sát & kiểm tra ranh giới:**
   - Đọc `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md` và `docs/TASKS.md`.
   - Kiểm tra `src/components/ui/` xem đã có primitive tái sử dụng (`Card`, `Badge`, ...) hay cần bổ sung component chung (domain-free).
2. **Định nghĩa schema / TypeScript types:**
   - Tạo `src/features/<feature-name>/types.ts` với interface/type strict, không dùng `any`.
3. **Chuẩn bị static data:**
   - Tạo `src/features/<feature-name>/data/*.ts` với kiểu `readonly <Type>[]`.
   - Nếu thông tin thật (tên công ty, số liệu, liên kết) chưa được cung cấp, dùng placeholder rõ ràng kèm `TODO(owner)` — tuyệt đối không tự bịa.
4. **Xây dựng UI components:**
   - Đặt UI đặc thù trong `src/features/<feature-name>/components/*.tsx` (tên file `kebab-case`).
   - Đặt UI tái sử dụng đa feature trong `src/components/ui/` (không import từ `src/features/` hay `src/app/`).
   - Export public API sạch qua `src/features/<feature-name>/index.ts`.
   - Đảm bảo semantic HTML, thứ tự heading (`h1` → `h2` → `h3`), `alt` text và `cn()` cho Tailwind CSS v4.
5. **Tích hợp vào ứng dụng:**
   - Kết nối feature vào `src/app/router.tsx` (hoặc `src/app/layout.tsx` nếu là thành phần layout chung) qua `@/features/<feature-name>`.
6. **Viết unit / component tests:**
   - Tạo test bằng Vitest + React Testing Library (`*.test.tsx`) kiểm tra render dữ liệu mẫu, trường hợp rỗng/optional và truy vấn theo accessibility role.
7. **Xác minh chất lượng:**
   - Chạy lần lượt: `npm run lint`, `npm run format:check`, `npm test -- --run`, `npm run build`.
8. **Cập nhật tài liệu:**
   - Thêm thuật ngữ & symbol mới vào `docs/GLOSSARY.md`.
   - Cập nhật trạng thái và nhật ký phiên vào `docs/TASKS.md` (và viết ADR trong `docs/decisions/` nếu thêm thư viện hoặc đổi kiến trúc).
