# AGENTS.md — Hướng dẫn làm việc cho AI Agent

## Tổng quan

**DevPortfolio** là website Portfolio cá nhân dành cho Backend / Full-stack Software Engineer, trình bày hồ sơ năng lực, kinh nghiệm và các Architecture Case Study (hệ thống phân tán, microservices, full-stack web) cho nhà tuyển dụng và Tech Lead. Dự án theo kiến trúc **Feature-based Modular Frontend** (Static Data-Driven, không phụ thuộc backend runtime), sử dụng React 19, TypeScript (strict), Vite 8, Tailwind CSS v4 và Vitest. Xem chi tiết kiến trúc và ranh giới module tại [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).

## Lệnh thường dùng

Mọi lệnh sau đã được xác minh chạy trực tiếp trên repo (Node `>=20.19.0` hoặc `>=22.13.0`, khuyến nghị Node 22 LTS):

| Mục đích         | Lệnh                   | Ghi chú                                                                          |
| :--------------- | :--------------------- | :------------------------------------------------------------------------------- |
| Chạy local dev   | `npm run dev`          | Khởi động Vite HMR server                                                        |
| Build production | `npm run build`        | Chạy `tsc -b && vite build`, xuất ra `dist/`                                     |
| Kiểm tra lint    | `npm run lint`         | Chạy `eslint .` (flat config)                                                    |
| Kiểm tra format  | `npm run format:check` | Chạy `prettier --check .`                                                        |
| Tự động format   | `npm run format`       | Chạy `prettier --write .`                                                        |
| Chạy test 1 lần  | `npm test -- --run`    | Chạy Vitest + React Testing Library (dùng cho CI/verify)                         |
| Preview build    | `npm run preview`      | Xem trước bản build tĩnh từ `dist/`                                              |
| Deploy GH Pages  | `npm run deploy`       | Chạy `predeploy` (`build` + `dist/404.html`) và đẩy `dist/` lên nhánh `gh-pages` |

## Quy ước tóm tắt

- **TypeScript strict:** Không dùng `any`, dùng `import type` (`verbatimModuleSyntax`), luôn kiểm tra truy cập mảng (`noUncheckedIndexedAccess`).
- **Import & Alias:** Dùng `@/*` (trỏ vào `src/*`) cho import xuyên thư mục; dùng đường dẫn tương đối trong cùng feature.
- **Ranh giới phụ thuộc:** `src/components/ui/` chỉ phụ thuộc `src/lib/`, tuyệt đối không import từ `src/features/`, `src/config/`, hay `src/app/`.
- **Styling & A11y:** Dùng Tailwind CSS v4 + helper `cn()` trong `src/lib/utils.ts`; giữ HTML ngữ nghĩa (`header`, `main`, `section`, `article`), phân cấp heading hợp lý và có `alt` text cho ảnh.
- **Dữ liệu thiếu:** Thông tin cá nhân/dự án thật chưa được cung cấp phải ghi `TODO(owner): <câu hỏi cụ thể>`, không tự bịa.
- Chi tiết quy ước đặt tên, CSS, test và danh sách thư viện cho phép xem tại [docs/CONVENTIONS.md](./docs/CONVENTIONS.md) và [docs/GLOSSARY.md](./docs/GLOSSARY.md).

## Khu vực cấm hoặc cần hỏi trước

- **Không sửa trực tiếp:** `dist/`, `node_modules/`.
- **Phải hỏi trước khi sửa:**
  - `package.json` và `package-lock.json` (khi chưa được yêu cầu thêm/nâng cấp package).
  - `.github/workflows/*` và cấu hình build/deploy (`vite.config.ts`, `tsconfig*.json`).
  - `.agents/skills/gemini-frontend-design/` và `skills-lock.json` (skill bên ngoài được quản lý bằng hash).

## Tuyệt đối không làm

1. Không commit hoặc ghi secret, token, API key, hay file `.env` / `.env.local` vào repo.
2. Không tự ý cài thêm npm package khi chưa được người dùng đồng ý.
3. Không dùng `any` hoặc tắt rule TypeScript/ESLint để né lỗi.
4. Không sửa hàng loạt file không liên quan tới nhiệm vụ hiện tại.
5. Không bịa domain thật, email thật, link LinkedIn/GitHub thật hay số liệu Case Study chưa có.

## Quy trình làm việc

1. **Đọc ngữ cảnh:** Đọc [docs/TASKS.md](./docs/TASKS.md) để nắm việc đang làm, việc tiếp theo và phần bị chặn. Nếu dùng skill/prompt phù hợp, tham chiếu `.agents/skills/*/SKILL.md` và `.agents/prompts/*.md`.
2. **Lập kế hoạch ngắn:** Xác định file bị ảnh hưởng và kiểm tra ranh giới kiến trúc trước khi sửa code.
3. **Thực thi tối giản:** Sửa đúng phạm vi, viết/cập nhật unit test trong `src/` bằng Vitest + RTL.
4. **Xác minh sau chỉnh sửa cuối:** Chạy lần lượt `npm run lint`, `npm run format:check`, `npm test -- --run`, `npm run build`.
5. **Cập nhật tài liệu:** Cập nhật [docs/TASKS.md](./docs/TASKS.md) (trạng thái + nhật ký phiên), cập nhật `docs/GLOSSARY.md` / `CHANGELOG.md` / ADR trong `docs/decisions/` nếu có thay đổi cấu trúc hoặc quyết định kiến trúc.

## Định nghĩa "hoàn thành" (Definition of Done)

Một tác vụ chỉ được xem là hoàn thành khi:

- [ ] Đúng phạm vi yêu cầu, không vi phạm ranh giới phụ thuộc trong [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).
- [ ] Tất cả lệnh `npm run lint`, `npm run format:check`, `npm test -- --run`, `npm run build` đều exit code `0` sau lần chỉnh sửa cuối cùng.
- [ ] Không chứa secret thật, không tự ý thêm package hoặc sửa file ngoài phạm vi.
- [ ] Thông tin chưa xác nhận được đánh dấu `TODO(owner)` rõ ràng.
- [ ] Đã cập nhật [docs/TASKS.md](./docs/TASKS.md) (và tài liệu liên quan nếu có thay đổi kiến trúc/thuật ngữ).
