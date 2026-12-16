# Theo dõi công việc & Nhật ký phiên (DevPortfolio)

Tài liệu theo dõi trạng thái hiện tại của dự án. AI Agent đọc file này đầu phiên và cập nhật cuối phiên.

## Đang làm

- Hoàn thiện bộ tài liệu định hướng dự án, quy trình AI Agent (`.agents/`), GitHub Actions CI (`.github/workflows/ci.yml`) và chuẩn hóa nhánh mặc định `main`.
- Chờ owner rà soát và điền các mục `TODO(owner)` (thông tin cá nhân, domain, danh sách Architecture Case Studies chính thức).

## Tiếp theo

1. **Điền cấu hình hồ sơ thật:** Tạo `.env.local` từ `.env.example` với tên thật, vai trò Backend/Full-stack, domain dự kiến trên Cloudflare Pages, email liên hệ và GitHub URL.
2. **Chốt nội dung Architecture Case Studies:** Thu thập 2–4 dự án tiêu biểu (hệ thống phân tán, microservices, full-stack web) kèm số liệu/kiến trúc thật để thay thế `mockProjects` trong `src/features/projects/data/mock-projects.ts` (dùng skill `.agents/skills/add-case-study/SKILL.md`).
3. **Thiết kế giao diện & điều hướng chính:** Nâng cấp `HomePlaceholderPage` trong `src/app/router.tsx` và `src/app/layout.tsx` thành giao diện Portfolio hoàn chỉnh (Hero, Architecture Case Studies, Experience/Skills, Contact), cân nhắc ADR nếu chọn thêm thư viện routing.
4. **Mở rộng domain types & feature mới:** Bổ sung `ArchitectureDecision`, `SkillGroup`, `ExperienceEntry`, `SocialLink` vào code và cập nhật `docs/GLOSSARY.md` (dùng skill `.agents/skills/add-feature/SKILL.md`).
5. **Triển khai Cloudflare Pages:** Kết nối repo lên Cloudflare Pages (`npm run build`, output `dist`), cấu hình biến `VITE_*` và kiểm tra preview URL.

## Bị chặn

- **Nội dung cá nhân & dự án thật (`TODO(owner)`):** Chưa có tên hiển thị chính thức, domain thật, link LinkedIn/GitHub/CV, email liên hệ chính thức, lựa chọn `LICENSE`, và danh sách Architecture Case Study kèm số liệu/tài liệu kiến trúc thực tế.
- **Quyết định kỹ thuật mở (chờ owner):** Có cần trang chi tiết riêng cho từng Case Study (client-side router như `react-router` hoặc hash/static routing) hay dùng single-page/modal trước, và có cần thêm workflow deploy dự phòng cho GitHub Pages hay không.

## Nhật ký phiên

| Ngày                 | Đã làm                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Còn dang dở                                                                                                                                       |
| :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2026-12-16 (Phiên 1) | Khởi tạo khung dự án Vite 8 + React 19 + TypeScript 6 (strict) + Tailwind CSS v4 + Vitest + RTL + ESLint 10 + Prettier 3; dựng cấu trúc `src/app/`, `src/features/projects/`, `src/components/ui/`, `src/config/site.ts`, `src/lib/utils.ts`; thêm smoke test `src/app/App.test.tsx`; tạo root commit `2981a90`.                                                                                                                                                       | Chưa có bộ tài liệu hướng dẫn agent, ADR, CI workflow và nội dung hồ sơ/case study thật.                                                          |
| 2026-12-16 (Phiên 2) | Đổi nhánh mặc định `master` → `main`; tạo `README.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `docs/*` (bao gồm ADR `0000` & `0001`), `.github/workflows/ci.yml`, `.github/pull_request_template.md`, `.agents/prompts/*`, `.agents/skills/{add-feature,add-case-study}/SKILL.md`; bổ sung chú thích `.env.example`, `.gitignore` và `.prettierignore`; xác minh toàn bộ `lint`, `format:check`, `test -- --run`, `build` đều pass. | Các thay đổi đang ở working tree để owner review trước khi commit; còn các mục `TODO(owner)` chờ owner điền trước khi build giao diện chính thức. |
