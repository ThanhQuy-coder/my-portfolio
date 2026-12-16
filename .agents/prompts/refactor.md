# Prompt: Refactor Code

## Đầu vào

- File hoặc module cần refactor và mục tiêu cụ thể (tách component, gom logic trùng lặp, làm rõ type, dọn ranh giới phụ thuộc).
- Tài liệu tham chiếu: `docs/ARCHITECTURE.md` và `docs/CONVENTIONS.md`.

## Các bước thực hiện

1. Đọc toàn bộ code liên quan và chạy baseline `npm test -- --run` cùng `npm run build` trước khi sửa.
2. Xác định các điểm cần cải thiện nhưng giữ nguyên hành vi bên ngoài (public API, DOM semantics, kết quả hiển thị).
3. Tách logic dùng chung thành helper thuần túy hoặc UI primitive đúng layer (`src/lib/`, `src/components/ui/`, `src/features/<name>/`).
4. Giữ các hàm ngắn, nông (`early return`), không lặp lại markup hoặc điều kiện phân nhánh.
5. Xóa import/biến dư thừa phát sinh sau khi refactor.
6. Chạy lại toàn bộ `npm run lint`, `npm run format:check`, `npm test -- --run` và `npm run build`.

## Tiêu chí kiểm tra

- Hành vi chức năng và test hiện có giữ nguyên 100% (trừ khi có yêu cầu đổi behavior rõ ràng).
- Ranh giới phụ thuộc giữa `lib/`, `components/ui/`, `features/`, `config/` và `app/` sạch sẽ hơn hoặc giữ đúng chuẩn.
- Không phát sinh lỗi TypeScript strict (`tsc -b`), ESLint hay Prettier.
- Không sửa lan sang các file ngoài phạm vi refactor đã thống nhất.

## Định dạng đầu ra

- Tóm tắt ngắn các thay đổi cấu trúc đã thực hiện (trước → sau) và lý do.
- Danh sách file đã sửa/xóa/tạo mới.
- Kết quả chạy `npm run lint`, `npm run format:check`, `npm test -- --run`, `npm run build` sau lần chỉnh sửa cuối.
