# Theo dõi công việc & Nhật ký phiên (DevPortfolio)

Tài liệu theo dõi trạng thái hiện tại của dự án. AI Agent đọc file này đầu phiên và cập nhật cuối phiên.

## Đang làm

- Cấu hình triển khai GitHub Pages bằng `gh-pages` (`base: '/my-portfolio/'`, router hỗ trợ `BASE_URL`, `predeploy` tạo `dist/404.html`, `npm run deploy`) và ghi `ADR-0003`.

## Tiếp theo

1. **Xác minh bản deploy trên GitHub Pages:** Kiểm tra trang live tại `https://thanhquy-coder.github.io/my-portfolio/` và bật GitHub Pages (branch `gh-pages`) trong repository Settings nếu chưa bật.
2. **Bổ sung thông tin mở rộng (tùy chọn):** Cập nhật `VITE_SITE_URL`, link LinkedIn hoặc CV PDF nếu muốn công bố thêm ngoài GitHub và email.
3. **Mở rộng section mới khi có thêm bằng chứng:** Dùng `.agents/skills/add-feature/SKILL.md` nếu muốn thêm section kinh nghiệm làm việc (`ExperienceEntry`) hoặc dự án mới trong tương lai.

## Bị chặn

- **Liên kết bổ sung (`TODO(owner)`):** Chưa có domain riêng ngoài GitHub Pages (`VITE_SITE_URL`) và link LinkedIn (nếu cần công bố).

## Nhật ký phiên

| Ngày                 | Đã làm                                                                                                                                                                                                                                                                                                                                                                                                                               | Còn dang dở                                                                                                     |
| :------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| 2026-12-16 (Phiên 1) | Khởi tạo khung dự án Vite 8 + React 19 + TypeScript 6 (strict) + Tailwind CSS v4 + Vitest + RTL + ESLint 10 + Prettier 3; dựng cấu trúc `src/app/`, `src/features/projects/`, `src/components/ui/`, `src/config/site.ts`, `src/lib/utils.ts`; thêm smoke test `src/app/App.test.tsx`; tạo root commit `2981a90`.                                                                                                                     | Chưa có bộ tài liệu hướng dẫn agent, ADR, CI workflow và nội dung hồ sơ/case study thật.                        |
| 2026-12-16 (Phiên 2) | Đổi nhánh mặc định `master` → `main`; tạo `README.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `docs/*` (ADR `0000` & `0001`), `.github/workflows/ci.yml`, `.github/pull_request_template.md`, `.agents/prompts/*`, `.agents/skills/*`; thêm `.env.local`, `LICENSE` (MIT) và commit `200f4ca`.                                                                                                    | Chưa dựng giao diện hoàn chỉnh và case study đối chiếu từ 3 repo nguồn.                                         |
| 2026-12-16 (Phiên 3) | Khảo sát trực tiếp 3 repo nguồn (`RepairShop`, `SAP`, `PPE.LandingPage`); triển khai concept **Architectural System Blueprint** (`IBM Plex Sans` + `JetBrains Mono`, dark default + light theme, song ngữ `EN`/`VI`); xây dựng History API router (`/`, `/projects/:slug`, Not Found); dựng đồ họa SVG tương tác cho hero topology và sơ đồ kiến trúc từng dự án; bổ sung unit/integration test, ghi `ADR-0002` và commit `8c193de`. | Chưa cấu hình deploy lên hosting tĩnh.                                                                          |
| 2026-12-16 (Phiên 4) | Cấu hình `base: '/my-portfolio/'` trong `vite.config.ts`; nâng cấp `RouterProvider` & `RouterLink` hỗ trợ `import.meta.env.BASE_URL` kèm unit test; cài `gh-pages` (`--save-dev`), thêm script `predeploy` (`dist/404.html` SPA fallback) & `deploy`; chạy `npm run deploy` lên nhánh `gh-pages`; cập nhật tài liệu & `ADR-0003`.                                                                                                    | Chờ kiểm tra thực tế URL live `https://thanhquy-coder.github.io/my-portfolio/` sau khi GitHub Pages build xong. |
| 2026-12-16 (Phiên 5) | Sửa CI thất bại do `README.md` thiếu dòng kết thúc; chạy kiểm tra định dạng, lint, test và build.                                                                                                                                                                                                                                                                                                                                    | —                                                                                                               |
