# Prompt: Review Code

## Đầu vào

- Phạm vi thay đổi cần review (danh sách file hoặc `git diff`).
- Tài liệu chuẩn đối chiếu: `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md`.

## Các bước thực hiện

1. Đọc toàn bộ diff và các file liên quan trực tiếp để hiểu ngữ cảnh đầy đủ.
2. Kiểm tra tính đúng đắn logic, xử lý trường hợp biên (`undefined` từ `noUncheckedIndexedAccess`, dữ liệu rỗng, URL/env thiếu).
3. Đối chiếu ranh giới phụ thuộc trong `docs/ARCHITECTURE.md` (ví dụ `src/components/ui/` không import từ `src/features/` hay `src/app/`).
4. Đối chiếu quy chuẩn TypeScript strict, Tailwind CSS v4 (`cn()`), semantic HTML và accessibility trong `docs/CONVENTIONS.md`.
5. Kiểm tra test đi kèm: có test bằng Vitest + RTL cho hành vi mới hoặc bug fix không, assertion có thực chất không.
6. Kiểm tra bảo mật: không có secret, token, `.env` thật, hay thông tin cá nhân/số liệu tự bịa (phải dùng `TODO(owner)` nếu thiếu).

## Tiêu chí kiểm tra

- Không có lỗi runtime, lỗi TS strict hoặc sử dụng `any`.
- Không vi phạm ranh giới layer hoặc thêm dependency ngoài `package.json` khi chưa xin phép.
- Không có lỗi accessibility cơ bản (heading sai cấp, thiếu `alt` text, element tương tác không phải `button`/`a`).
- Mọi lệnh `npm run lint`, `npm run format:check`, `npm test -- --run`, `npm run build` phải chạy đạt trên trạng thái cuối.

## Định dạng đầu ra

- **Tóm tắt đánh giá:** `Approve` hoặc `Request Changes` (1–2 câu).
- **Danh sách phát hiện** (chia theo mức độ `Critical`, `Major`, `Minor`):
  - `[Mức độ]` `<đường-dẫn-file>:<số-dòng>` — Mô tả vấn đề cụ thể và hướng sửa đề xuất.
- **Xác minh thực tế:** Ghi rõ các lệnh kiểm tra đã chạy (hoặc chưa chạy) và kết quả cụ thể.
