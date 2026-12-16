# Prompt: Viết Unit / Component Tests

## Đầu vào

- Đường dẫn module, component hoặc hook cần bổ sung test trong `src/`.
- Hành vi kỳ vọng, edge cases và quy ước test tại `docs/CONVENTIONS.md` và `src/test/setup.ts`.

## Các bước thực hiện

1. Đọc kỹ file nguồn, các types liên quan và test hiện có (nếu có) như `src/app/App.test.tsx`.
2. Liệt kê các kịch bản cần kiểm tra: happy path, dữ liệu thiếu/mảng rỗng, optional props, fallback khi `import.meta.env` chưa đặt, trạng thái UI theo props/variant.
3. Tạo hoặc cập nhật file test đặt cạnh file nguồn (`*.test.tsx` hoặc `*.spec.ts`).
4. Import `describe`, `it`, `expect` tường minh từ `vitest`; dùng `render`, `screen`, `userEvent` từ `@testing-library/react` / `@testing-library/user-event`.
5. Ưu tiên truy vấn theo accessibility (`getByRole`, `getByLabelText`, `getByText`); hạn chế mock trừ khi thật sự cần cô lập `import.meta.env` hoặc module ngoài.
6. Chạy `npm test -- --run`, `npm run lint`, `npm run format:check` và `npm run build` sau lần sửa cuối.

## Tiêu chí kiểm tra

- Test tuân thủ TypeScript strict (không dùng `any`, xử lý đầy đủ kiểu có thể `undefined`).
- Không bỏ qua (`skip`) hoặc nới lỏng assertion để ép test pass.
- Test kiểm chứng hành vi người dùng/đầu ra thực tế thay vì chi tiết cài đặt nội bộ.
- Toàn bộ test suite pass khi chạy `npm test -- --run`.

## Định dạng đầu ra

- Danh sách file test đã tạo/cập nhật kèm đường dẫn.
- Bảng ngắn các kịch bản đã bao phủ (tên test → hành vi được kiểm chứng).
- Kết quả chạy thực tế của `npm test -- --run`, `npm run lint`, `npm run format:check`, `npm run build`.
