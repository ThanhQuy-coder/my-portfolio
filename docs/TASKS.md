# Theo dõi công việc & Nhật ký phiên (DevPortfolio)

Tài liệu theo dõi trạng thái hiện tại của dự án. AI Agent đọc file này đầu phiên và cập nhật cuối phiên.

## Đang làm

- Hoàn thiện giao diện Portfolio theo concept **Architectural System Blueprint** dựa trên bằng chứng từ 3 repository nguồn (`RepairShop`, `SAP`, `PPE.LandingPage`) cùng routing `/projects/:slug` và ADR `0002`.

## Tiếp theo

1. **Triển khai lên Cloudflare Pages:** Kết nối nhánh `main` lên Cloudflare Pages (`npm run build`, output `dist`), kiểm tra trực tiếp deep link `/projects/repairshop`, `/projects/sap`, `/projects/ppe-landing-page`, và cập nhật `VITE_SITE_URL` khi có domain thật.
2. **Bổ sung thông tin mở rộng (tùy chọn):** Cập nhật link LinkedIn hoặc CV PDF nếu muốn công bố thêm ngoài GitHub và email.
3. **Mở rộng section mới khi có thêm bằng chứng:** Dùng `.agents/skills/add-feature/SKILL.md` nếu muốn thêm section kinh nghiệm làm việc (`ExperienceEntry`) hoặc dự án mới trong tương lai.

## Bị chặn

- **Domain thật & liên kết bổ sung (`TODO(owner)`):** Chưa có domain production chính thức (`VITE_SITE_URL`) và link LinkedIn (nếu cần công bố).

## Nhật ký phiên

| Ngày                 | Đã làm                                                                                                                                                                                                                                                                                                                            | Còn dang dở                                                                                                                                                                                        |
| :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-16 (Phiên 1) | Khởi tạo khung dự án Vite 8 + React 19 + TypeScript 6 (strict) + Tailwind CSS v4 + Vitest + RTL + ESLint 10 + Prettier 3; dựng cấu trúc `src/app/`, `src/features/projects/`, `src/components/ui/`, `src/config/site.ts`, `src/lib/utils.ts`; thêm smoke test `src/app/App.test.tsx`; tạo root commit `2981a90`.                  | Chưa có bộ tài liệu hướng dẫn agent, ADR, CI workflow và nội dung hồ sơ/case study thật.                                                                                                           |
| 2026-12-16 (Phiên 2) | Đổi nhánh mặc định `master` → `main`; tạo `README.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `docs/*` (ADR `0000` & `0001`), `.github/workflows/ci.yml`, `.github/pull_request_template.md`, `.agents/prompts/*`, `.agents/skills/*`; thêm `.env.local`, `LICENSE` (MIT) và commit `200f4ca`. | Chưa dựng giao diện hoàn chỉnh và case study đối chiếu từ 3 repo nguồn.                                                                                                                            |
| 2026-12-16 (Phiên 3) | Khảo sát trực tiếp 3 repo nguồn (`RepairShop`, `SAP`, `PPE.LandingPage`); triển khai concept **Architectural System Blueprint** (`IBM Plex Sans` + `JetBrains Mono`, dark default + light theme, song ngữ `EN                                                                                                                     | VI`); xây dựng History API router (`/`, `/projects/:slug`, Not Found); dựng đồ họa SVG tương tác cho hero topology và sơ đồ kiến trúc từng dự án; bổ sung unit/integration test và ghi ADR `0002`. | Chờ triển khai lên Cloudflare Pages và điền `VITE_SITE_URL` khi có domain chính thức. |
