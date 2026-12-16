import type { ProjectCaseStudy, ProjectSlug } from '../types';

export const projects: readonly ProjectCaseStudy[] = [
  {
    id: 'repairshop',
    slug: 'repairshop',
    title: 'RepairShop',
    category: {
      en: 'Backend Architecture & Guarded AI Integration',
      vi: 'Kiến trúc Backend & Tích hợp AI Có Kiểm soát',
    },
    role: {
      en: 'Solo Developer (Internship Graduation Thesis)',
      vi: 'Phát triển độc lập (Đồ án thực tập tốt nghiệp)',
    },
    summary: {
      en: 'Electronics repair, spare parts inventory, booking, and warranty platform built with Clean Architecture on .NET 10, PostgreSQL, React 19, and a local FastAPI AI service isolated from direct database access.',
      vi: 'Hệ thống quản lý sửa chữa thiết bị điện tử, linh kiện, đặt lịch và bảo hành xây dựng theo Clean Architecture trên .NET 10, PostgreSQL, React 19 cùng dịch vụ AI FastAPI cục bộ tách biệt hoàn toàn khỏi cơ sở dữ liệu.',
    },
    context: {
      en: 'Designed and built as an Internship Graduation Thesis covering end-to-end service operations across Admin, Receptionist, Technician, and Customer roles.',
      vi: 'Được thiết kế và xây dựng làm Đồ án Thực tập Tốt nghiệp, bao phủ toàn bộ quy trình vận hành giữa 4 vai trò Admin, Receptionist, Technician và Customer.',
    },
    problem: {
      en: 'Device repair operations require strict ticket state transitions, conflict-free appointment slots and spare-part deductions, and customer-facing AI assistance that cannot leak internal data or fabricate prices and bookings.',
      vi: 'Nghiệp vụ sửa chữa đòi hỏi máy trạng thái phiếu chặt chẽ, đặt lịch và xuất kho linh kiện không xung đột đồng thời, đồng thời hỗ trợ tư vấn AI mà không được rò rỉ dữ liệu nội bộ hay tự bịa giá và tạo lịch hẹn trái phép.',
    },
    solution: {
      en: 'Implemented a .NET 10 Web API following Clean Architecture and CQRS/MediatR backed by PostgreSQL, paired with a React 19 TypeScript frontend, SignalR real-time notifications, and a FastAPI multi-agent advisory service connected strictly via backend-pushed context.',
      vi: 'Xây dựng Web API .NET 10 theo Clean Architecture và CQRS/MediatR dùng PostgreSQL, kết hợp frontend React 19 TypeScript, thông báo thời gian thực SignalR và dịch vụ tư vấn đa tác tử FastAPI chỉ nhận ngữ cảnh do backend cấp.',
    },
    architectureSummary: {
      en: 'Five .NET projects (Domain, Application, Infrastructure, API, Shared) enforce dependency inversion around RepairTicketStateMachine. The Python AI service contains zero SQL drivers, validates requests via X-Internal-Api-Key, runs local Ollama only for diagnosis, and has all returned prices overridden by backend catalog records.',
      vi: 'Năm project .NET (Domain, Application, Infrastructure, API, Shared) giữ chặt ranh giới phụ thuộc quanh RepairTicketStateMachine. Dịch vụ AI Python không chứa driver SQL, xác thực qua X-Internal-Api-Key, chỉ gọi Ollama cục bộ cho chẩn đoán và mọi mức giá đều được backend ghi đè theo danh mục thật.',
    },
    workflowTitle: {
      en: '11-State Repair Ticket Lifecycle (RepairTicketStateMachine)',
      vi: 'Vòng đời phiếu sửa chữa 11 trạng thái (RepairTicketStateMachine)',
    },
    workflowSteps: {
      en: [
        'CHECKED_IN -> ASSIGNED -> DIAGNOSING -> WAITING_APPROVAL (diagnosis required before quote)',
        'WAITING_APPROVAL -> IN_REPAIR | WAITING_PARTS | ON_HOLD | CLOSED_REJECTED',
        'IN_REPAIR -> QA_TESTING (part deduction creates InventoryTransaction; QA failure loops back to IN_REPAIR)',
        'QA_TESTING -> READY_FOR_PICKUP -> DELIVERED (paid invoice required before delivery; unlocks warranty & review)',
      ],
      vi: [
        'CHECKED_IN -> ASSIGNED -> DIAGNOSING -> WAITING_APPROVAL (bắt buộc có kết quả chẩn đoán trước báo giá)',
        'WAITING_APPROVAL -> IN_REPAIR | WAITING_PARTS | ON_HOLD | CLOSED_REJECTED',
        'IN_REPAIR -> QA_TESTING (xuất linh kiện tạo InventoryTransaction; lỗi QA quay lại IN_REPAIR)',
        'QA_TESTING -> READY_FOR_PICKUP -> DELIVERED (bắt buộc hóa đơn đã thanh toán trước khi giao và mở bảo hành)',
      ],
    },
    highlights: {
      en: [
        'Backend overrides AI quotation prices from PostgreSQL catalog and strips unverified IDs or currency leaks',
        'PostgreSQL pg_advisory_xact_lock prevents concurrent appointment slot overbooking and duplicate ticket conversions',
        'Custom BCrypt + HMAC-SHA256 JWT auth with rotated SHA-256 HttpOnly refresh cookies across 4 roles and 6 policies',
      ],
      vi: [
        'Backend ghi đè toàn bộ giá AI trả về từ danh mục PostgreSQL và lọc ID hoặc câu khẳng định sai lệch',
        'PostgreSQL pg_advisory_xact_lock chặn trùng lịch đặt chỗ và chuyển đổi trùng phiếu sửa chữa',
        'Xác thực BCrypt + JWT HMAC-SHA256 kèm refresh cookie HttpOnly xoay vòng băm SHA-256 cho 4 vai trò và 6 policy',
      ],
    },
    techStack: [
      {
        group: { en: 'Backend (.NET 10)', vi: 'Backend (.NET 10)' },
        items: [
          'ASP.NET Core',
          'Clean Architecture',
          'MediatR (CQRS)',
          'FluentValidation',
          'EF Core',
          'PostgreSQL',
          'SignalR',
          'Serilog',
        ],
      },
      {
        group: { en: 'Auth & Workers', vi: 'Xác thực & Nền' },
        items: [
          'JWT Bearer',
          'BCrypt.Net-Next',
          'HttpOnly Refresh Token',
          'SlaMonitoringWorker',
          'AppointmentNoShowWorker',
        ],
      },
      {
        group: { en: 'Frontend', vi: 'Frontend' },
        items: [
          'React 19',
          'TypeScript',
          'Vite',
          'React Router',
          'Zustand',
          'Axios',
          'CSS Modules',
        ],
      },
      {
        group: { en: 'AI Advisory Service', vi: 'Dịch vụ AI Tư vấn' },
        items: [
          'Python 3.12',
          'FastAPI',
          'Pydantic (extra=forbid)',
          'LangGraph / 6-Step Pipeline',
          'scikit-learn TF-IDF',
          'Local Ollama',
        ],
      },
    ],
    keyDecisions: [
      {
        id: 'zero-db-ai-boundary',
        title: {
          en: 'Zero-DB AI isolation & backend price override',
          vi: 'Cô lập AI khỏi DB & backend ghi đè giá',
        },
        decision: {
          en: 'AI service receives catalog, slot, warranty, and tracking context inline from .NET and returns item IDs only for quotation.',
          vi: 'Dịch vụ AI nhận ngữ cảnh danh mục, lịch, bảo hành và tra cứu trực tiếp từ .NET và chỉ trả về itemId cho báo giá.',
        },
        rationale: {
          en: 'Prevents LLM prompt injection or hallucinations from leaking PostgreSQL credentials, internal cost prices, PII, or fabricating service fees.',
          vi: 'Ngăn prompt injection hoặc ảo giác mô hình làm lộ thông tin PostgreSQL, giá vốn nội bộ, dữ liệu cá nhân hoặc tự bịa phí sửa chữa.',
        },
        tradeOff: {
          en: 'Larger per-request JSON context payloads (bounded up to 200 services/parts and 60 slots) and higher coupling to backend DTO contracts.',
          vi: 'Payload JSON mỗi yêu cầu lớn hơn (giới hạn tối đa 200 dịch vụ/linh kiện, 60 khung giờ) và phụ thuộc chặt vào hợp đồng DTO phía backend.',
        },
        evidence:
          'backend/Backend.Infrastructure/AI/AIConsultationClient.cs (MapQuotation, MapAppointment); ai-service/app/schemas/agent_models.py',
      },
      {
        id: 'single-llm-budget',
        title: {
          en: 'Single-LLM-call budget with deterministic domain agents',
          vi: 'Giới hạn 1 lần gọi LLM với các tác tử tất định',
        },
        decision: {
          en: 'Only DiagnosisAgent calls local Ollama (with offline fallback); intent routing uses rule-first + scikit-learn TF-IDF, while Quotation, Appointment, Warranty, and Tracking are purely deterministic.',
          vi: 'Chỉ DiagnosisAgent gọi Ollama cục bộ (có chế độ offline); phân loại ý định dùng luật kết hợp scikit-learn TF-IDF, còn Báo giá, Đặt lịch, Bảo hành và Tra cứu chạy hoàn toàn tất định.',
        },
        rationale: {
          en: 'Keeps latency predictable on local hardware, eliminates numeric hallucination in prices/slots, and confines LLM hosts to localhost.',
          vi: 'Giữ độ trễ ổn định trên phần cứng cục bộ, loại bỏ sai số số học ở giá/lịch và khóa LLM chạy nội bộ trên localhost.',
        },
        tradeOff: {
          en: 'Non-diagnosis replies use structured templates rather than free-form prose, and SemaphoreSlim(2, 2) caps concurrent consultations to protect local Ollama.',
          vi: 'Phản hồi ngoài chẩn đoán theo mẫu có cấu trúc thay vì hội thoại tự do, và SemaphoreSlim(2, 2) giới hạn tối đa 2 luồng tư vấn đồng thời.',
        },
        evidence:
          'ai-service/app/orchestration/pipeline.py; ai-service/app/ml/intent_classifier.py; ai-service/app/core/config.py',
      },
      {
        id: 'pg-advisory-locks',
        title: {
          en: 'PostgreSQL advisory locks & xmin optimistic concurrency',
          vi: 'Khóa tư vấn PostgreSQL & kiểm soát đồng thời xmin',
        },
        decision: {
          en: 'Use pg_advisory_xact_lock on slot booking and appointment-to-ticket conversion alongside EF Core xmin row-versioning.',
          vi: 'Dùng pg_advisory_xact_lock khi đặt lịch và chuyển đổi lịch thành phiếu cùng row-versioning xmin của EF Core.',
        },
        rationale: {
          en: 'Prevents double-booking beyond slot MaxCapacity and duplicate ticket creation without introducing external Redis distributed locks.',
          vi: 'Chống đặt vượt MaxCapacity và tạo trùng phiếu mà không cần thêm hạ tầng Redis distributed lock.',
        },
        tradeOff: {
          en: 'Couples transaction locking semantics directly to PostgreSQL.',
          vi: 'Gắn chặt cơ chế khóa giao dịch vào PostgreSQL.',
        },
        evidence:
          'backend/Backend.Infrastructure/Persistence/Repositories/AppointmentRepository.cs; UnitOfWork.cs',
      },
      {
        id: 'circuit-breaker-rate-limit',
        title: {
          en: 'Layered rate limiting & lightweight custom circuit breaker',
          vi: 'Giới hạn tần suất nhiều lớp & circuit breaker tối giản',
        },
        decision: {
          en: 'Separate anonymous tracking endpoints and enforce per-IP ASP.NET rate limiters plus a custom 3-failure / 30s circuit breaker around AI calls.',
          vi: 'Tách controller tra cứu công khai, áp dụng rate limit theo IP/số điện thoại và viết circuit breaker (3 lỗi / 30 giây) bọc ngoài lệnh gọi AI.',
        },
        rationale: {
          en: 'Protects public tracking, appointment lookup, and AI endpoints from abuse and cascading local Ollama timeouts without extra dependencies.',
          vi: 'Bảo vệ endpoint công khai và AI trước lạm dụng hoặc nghẽn dây chuyền khi Ollama chậm mà không cần thêm thư viện ngoài.',
        },
        tradeOff: {
          en: 'In-memory limiters and circuit state stay per-instance; HalfOpen probe guard is noted in code as a known refinement.',
          vi: 'Trạng thái limiter và circuit breaker nằm trong bộ nhớ từng instance; trạng thái HalfOpen vẫn còn dư địa hoàn thiện thêm cơ chế khóa 1 probe.',
        },
        evidence:
          'backend/Backend.API/Controllers/PublicTrackingController.cs; backend/Backend.Infrastructure/AI/AICircuitBreaker.cs',
      },
    ],
    metrics: [],
    testingScope: {
      en: 'Repository includes backend unit tests (xUnit, Moq), PostgreSQL integration tests (WebApplicationFactory with Testcontainers postgres:16-alpine), and a Python pytest suite for the AI service pipeline and security rules. Frontend package.json defines no test runner; live coverage or pass rates are not claimed.',
      vi: 'Repository có sẵn unit test backend (xUnit, Moq), integration test với PostgreSQL thật (WebApplicationFactory + Testcontainers postgres:16-alpine) và bộ pytest cho pipeline cùng quy tắc bảo mật của dịch vụ AI. Frontend chưa cấu hình test runner; không tuyên bố tỷ lệ pass hoặc độ phủ khi chưa chạy thực tế.',
    },
    repoUrl: 'https://github.com/ThanhQuy-coder/RepairShop',
    diagram: {
      variant: 'repairshop',
      title: {
        en: 'Trust Boundary: Backend .NET 10 API <-> Isolated FastAPI AI Service',
        vi: 'Ranh giới Tin cậy: Backend .NET 10 <-> Dịch vụ AI FastAPI Cô lập',
      },
      caption: {
        en: 'Backend acts as the sole PostgreSQL reader and price/slot authority. Select any node to inspect its verified contract and source files.',
        vi: 'Backend là nguồn đọc PostgreSQL duy nhất và là chuẩn gốc về giá/lịch hẹn. Chọn từng thành phần để xem cơ chế và file nguồn đã xác minh.',
      },
      nodes: [
        {
          id: 'react-client',
          label: 'React 19 SPA',
          shortLabel: 'Role Portals + SignalR',
          layer: { en: 'Presentation & Real-Time UI', vi: 'Giao diện & Thời gian thực' },
          summary: {
            en: 'Role-guarded portals (Public, Customer, Staff, Admin) using Axios silent JWT refresh and SignalR notifications.',
            vi: 'Các cổng theo vai trò (Public, Customer, Staff, Admin) dùng Axios tự làm mới JWT và nhận thông báo SignalR.',
          },
          details: {
            en: [
              'Pre-fills AI booking drafts for review; creates appointments only on explicit user click to POST /api/appointments',
              'SignalR /hubs/notifications falls back gracefully to polling without blocking app startup',
            ],
            vi: [
              'Hiển thị bản nháp đặt lịch từ AI để khách kiểm tra; chỉ gọi POST /api/appointments khi người dùng bấm xác nhận',
              'SignalR /hubs/notifications tự chuyển sang polling dự phòng nếu mất kết nối mà không chặn khởi động',
            ],
          },
          evidence:
            'frontend/src/pages/website/ConsultationPage.tsx; frontend/src/services/apiClient.ts',
        },
        {
          id: 'dotnet-api',
          label: '.NET 10 Clean API',
          shortLabel: 'CQRS + State Machine',
          layer: { en: 'Domain & Policy Authority', vi: 'Trung tâm Nghiệp vụ & Chính sách' },
          summary: {
            en: 'CQRS/MediatR handlers, FluentValidation, custom BCrypt/JWT RBAC (4 roles, 6 policies), and 11-state RepairTicketStateMachine.',
            vi: 'MediatR CQRS, FluentValidation, phân quyền BCrypt/JWT tự xây (4 vai trò, 6 policy) và máy trạng thái 11 bước.',
          },
          details: {
            en: [
              'Enforces domain invariants across check-in, diagnosis, quote versioning, part usage, QA loop, payment, and warranty',
              'Runs SlaMonitoringWorker and AppointmentNoShowWorker every 5 minutes via PeriodicTimer',
            ],
            vi: [
              'Thực thi ràng buộc từ tiếp nhận, chẩn đoán, báo giá theo phiên bản, xuất linh kiện, kiểm thử QA tới thanh toán và bảo hành',
              'Hai BackgroundService (SlaMonitoringWorker, AppointmentNoShowWorker) chạy định kỳ mỗi 5 phút',
            ],
          },
          evidence:
            'backend/Backend.Domain/Modules/Tickets/RepairTicketStateMachine.cs; backend/Backend.API/Program.cs',
        },
        {
          id: 'postgres-db',
          label: 'PostgreSQL',
          shortLabel: 'Locks + xmin (32 DbSet)',
          layer: { en: 'Primary Persistence', vi: 'Lưu trữ Dữ liệu Gốc' },
          summary: {
            en: 'EF Core AppDbContext (32 DbSets) with pg_advisory_xact_lock and xmin row-versioning; accessible exclusively by .NET Backend.',
            vi: 'EF Core AppDbContext (32 DbSet) dùng pg_advisory_xact_lock và xmin; chỉ Backend .NET được phép truy cập trực tiếp.',
          },
          details: {
            en: [
              'ServiceCatalogQueryService queries active Services, Parts, and Inventories with AsNoTracking() excluding CostPrice',
              'Auto-syncs TicketSLA records inside SaveChangesAsync overrides',
            ],
            vi: [
              'ServiceCatalogQueryService đọc Services, Parts, Inventories bằng AsNoTracking() và loại bỏ giá vốn CostPrice',
              'Tự động đồng bộ bản ghi TicketSLA ngay trong SaveChangesAsync',
            ],
          },
          evidence:
            'backend/Backend.Infrastructure/Persistence/AppDbContext.cs; ServiceCatalogQueryService.cs',
        },
        {
          id: 'ai-boundary',
          label: 'Trust Boundary',
          shortLabel: 'Price Override Gate',
          layer: { en: 'Context Push & Price Override', vi: 'Đẩy Ngữ cảnh & Ghi đè Giá' },
          summary: {
            en: 'X-Internal-Api-Key auth (hmac.compare_digest), SemaphoreSlim(2, 2) concurrency cap, AICircuitBreaker, and strict DTO validation.',
            vi: 'Xác thực X-Internal-Api-Key (hmac.compare_digest), giới hạn 2 luồng SemaphoreSlim, AICircuitBreaker và kiểm tra DTO chặt chẽ.',
          },
          details: {
            en: [
              'AIConsultationClient.MapQuotation ignores AI numbers and resolves BasePrice/UnitPrice directly from PostgreSQL dictionaries',
              'RequiresUserConfirmation is hardcoded to true; GUEST actors cannot query unfiltered customer lists',
            ],
            vi: [
              'AIConsultationClient.MapQuotation bỏ qua giá từ AI và tra trực tiếp BasePrice/UnitPrice từ danh mục thật',
              'Gắn cứng RequiresUserConfirmation = true; khách vãng lai (GUEST) không truy xuất được danh sách khi thiếu mã',
            ],
          },
          evidence:
            'backend/Backend.Infrastructure/AI/AIConsultationClient.cs; ai-service/app/core/security.py',
          isBoundary: true,
        },
        {
          id: 'fastapi-mas',
          label: 'FastAPI 6-Step Pipeline',
          shortLabel: 'Zero SQL Drivers',
          layer: { en: 'AI Advisory Service (Zero SQL)', vi: 'Dịch vụ Tư vấn AI (Không SQL)' },
          summary: {
            en: 'Validates extra=forbid schemas, classifies 6 intents via rules + TF-IDF, and executes specialized deterministic/LLM agents.',
            vi: 'Kiểm tra schema extra=forbid, phân loại 6 ý định bằng luật + TF-IDF và điều phối các tác tử chuyên biệt.',
          },
          details: {
            en: [
              'Contains zero PostgreSQL or SQL drivers in requirements.txt / requirements-mas.txt',
              'Post-processor _clean_quotation & _clean_appointment strip unknown IDs and full slots before returning to Backend',
            ],
            vi: [
              'Không cài bất kỳ driver PostgreSQL hay SQL nào trong requirements.txt / requirements-mas.txt',
              'Hậu kiểm _clean_quotation & _clean_appointment loại bỏ ID lạ và khung giờ đã đầy trước khi trả về Backend',
            ],
          },
          evidence:
            'ai-service/app/orchestration/pipeline.py; ai-service/app/orchestration/postprocess.py',
        },
        {
          id: 'local-ollama',
          label: 'Local Ollama LLM',
          shortLabel: 'Localhost Diagnosis',
          layer: { en: 'Diagnosis Generation Only', vi: 'Chỉ Sinh Chẩn đoán Cục bộ' },
          summary: {
            en: 'Host-restricted localhost OpenAI-compatible client invoked solely by DiagnosisAgent with offline deterministic fallback.',
            vi: 'Client tương thích OpenAI bị khóa chặt trên localhost, chỉ được DiagnosisAgent gọi và có chế độ offline dự phòng.',
          },
          details: {
            en: [
              'Settings.validate_local_llm rejects external cloud LLM hosts outside localhost/loopback allowlist',
              'Sanitizes leaked currency figures or certainty wording via Regex before displaying to users',
            ],
            vi: [
              'Settings.validate_local_llm từ chối mọi host LLM ngoài danh sách localhost/loopback cho phép',
              'Bộ lọc Regex xóa mọi giá tiền hoặc từ khẳng định chắc chắn rò rỉ trong lời giải thích chẩn đoán',
            ],
          },
          evidence: 'ai-service/app/llm/llm_client.py; ai-service/app/agents/diagnosis/agent.py',
        },
      ],
    },
  },
  {
    id: 'sap',
    slug: 'sap',
    title: 'SAP',
    category: {
      en: 'Local-First Desktop Cryptography & Workspace',
      vi: 'Ứng dụng Desktop Cục bộ & Mật mã học',
    },
    role: {
      en: 'Solo Developer (Personal Technical Project)',
      vi: 'Phát triển độc lập (Dự án cá nhân)',
    },
    summary: {
      en: 'Windows local-first desktop work platform unifying an encrypted password Vault, Markdown Notepad, and Dev Scratchpad in a compact PySide6 / Qt6 runtime with zero cloud dependencies.',
      vi: 'Nền tảng làm việc cục bộ trên Windows hợp nhất Trình quản lý Mật khẩu mã hóa (Vault), Trình soạn thảo Markdown (Notepad) và Dev Scratchpad trên PySide6 / Qt6 không phụ thuộc đám mây.',
    },
    context: {
      en: 'Built for Windows 10/11 (x64) with strict module isolation, zero-temp sensitive exports, and automated packaging gates via PyInstaller.',
      vi: 'Xây dựng cho Windows 10/11 (x64) với cơ chế cô lập module nghiêm ngặt, xuất file nhạy cảm hoàn toàn trên RAM và quy trình đóng gói tự động bằng PyInstaller.',
    },
    problem: {
      en: 'Developers routinely juggle credentials, technical Markdown notes, and quick data transforms across disconnected tools that either require cloud accounts or expose plaintext secrets in %TEMP%, OS clipboard history, or unguarded databases.',
      vi: 'Lập trình viên thường xuyên dùng song song công cụ lưu mật khẩu, ghi chú Markdown và chuyển đổi dữ liệu rời rạc, dễ làm lộ bí mật qua đám mây, thư mục %TEMP%, lịch sử clipboard hoặc lưu trữ không tách biệt.',
    },
    solution: {
      en: 'Constructed a unified PySide6 desktop shell hosting three AST-isolated modules: an Envelope-Encrypted Vault backed by SQLite Blind Storage and Win32 OS guards, an atomic-write Markdown editor with XSS-sanitized preview, and an offline Dev Scratchpad.',
      vi: 'Phát triển shell PySide6 thống nhất chứa 3 module được kiểm tra cách ly bằng AST: Vault mã hóa phong bì trên SQLite Blind Storage kèm bảo vệ Win32, trình soạn thảo Markdown ghi file nguyên tử có lọc XSS khi preview, và Dev Scratchpad offline.',
    },
    architectureSummary: {
      en: 'A 256-bit random DEK is held in a mutable bytearray and wrapped in SQLite key_slots using Argon2id-derived KEKs (Master Password, Crockford Base32 Recovery Key, or Win32 DPAPI Quick Unlock with 5-minute re-auth). Standard SQLite 3 stores non-secret routing columns plus encrypted_blob payloads bound by canonical AAD.',
      vi: 'Khóa DEK 256-bit ngẫu nhiên được giữ trong bytearray khả biến và bọc trong bảng key_slots bằng KEK dẫn xuất từ Argon2id (Master Password, Recovery Key Crockford Base32 hoặc Windows DPAPI Quick Unlock kèm xác thực lại sau 5 phút). SQLite 3 tiêu chuẩn lưu cột điều phối và encrypted_blob được ràng buộc bằng AAD chuẩn hóa.',
    },
    workflowTitle: {
      en: 'Platform Modules & Envelope Encryption Flow',
      vi: 'Ba Module Nền tảng & Luồng Mã hóa Phong bì',
    },
    workflowSteps: {
      en: [
        'Vault: Multi-vault .vault files, Argon2id (64 MiB, t=3, p=4), AES-256-GCM / ChaCha20-Poly1305 AEAD, RFC 6238 TOTP, zxcvbn audit, RAM-only encrypted .xlsx export',
        'Win32 OS Guards: Clipboard history/cloud exclusion flags + 20s SHA-256 auto-clear, WTS_SESSION_LOCK / Sleep auto-lock, ctypes.memset buffer wiping',
        'Notepad: Multi-tab .txt/.md editor with encoding/EOL preservation, atomic same-dir write (zero %TEMP%), markdown-it-py allowlist sanitizer, native QPdfWriter export',
        'Dev Scratchpad: Offline JSON format/minify, Base64, URL codec, UUID v4, Unix/ISO timestamp converter, and SHA-256/SHA-512 hashing',
      ],
      vi: [
        'Vault: Hỗ trợ nhiều file .vault, Argon2id (64 MiB, t=3, p=4), AEAD AES-256-GCM / ChaCha20-Poly1305, TOTP RFC 6238, kiểm tra độ mạnh zxcvbn, xuất .xlsx mã hóa hoàn toàn trên RAM',
        'Bảo vệ tầng Win32: Chặn lịch sử Win+V/Cloud Clipboard + tự xóa sau 20 giây theo SHA-256, tự khóa khi Win+L/Sleep, xóa vùng đệm bytearray bằng ctypes.memset',
        'Notepad: Nhiều tab .txt/.md giữ nguyên encoding/EOL, ghi file nguyên tử cùng thư mục (không qua %TEMP%), render markdown-it-py lọc XSS, xuất PDF qua QPdfWriter',
        'Dev Scratchpad: Định dạng/rút gọn JSON, Base64, URL encode/decode, UUID v4, chuyển đổi Unix/ISO timestamp và băm SHA-256/SHA-512 ngoại tuyến',
      ],
    },
    highlights: {
      en: [
        'Envelope Encryption binds every ciphertext to vault_id, entry_id, record_version, and cipher_id via canonical AAD',
        'SQLite Blind Storage keeps all account titles, categories, credentials, notes, and TOTP secrets inside encrypted_blob (WAL + secure_delete=ON)',
        'Automated AST isolation tests enforce zero cross-imports between Notepad, Scratchpad, and Vault secrets',
      ],
      vi: [
        'Envelope Encryption gắn chặt mọi bản mã với vault_id, entry_id, record_version và cipher_id qua chuỗi AAD chuẩn hóa',
        'SQLite Blind Storage gói toàn bộ tiêu đề, danh mục, tài khoản, ghi chú và TOTP secret trong encrypted_blob (WAL + secure_delete=ON)',
        'Test phân tích AST tự động chặn tuyệt đối việc Notepad hay Scratchpad import chéo vào dữ liệu nhạy cảm của Vault',
      ],
    },
    techStack: [
      {
        group: { en: 'Runtime & GUI', vi: 'Runtime & Giao diện' },
        items: ['Python 3.12+', 'PySide6-Essentials (Qt6)', 'Pure QSS Themes', 'uv'],
      },
      {
        group: { en: 'Cryptography & Security', vi: 'Mật mã & Bảo mật' },
        items: [
          'argon2-cffi (Argon2id)',
          'cryptography (AES-256-GCM / ChaCha20-Poly1305)',
          'Win32 DPAPI (CryptProtectData)',
          'Win32 Clipboard & WTS Monitor',
          'ctypes.memset',
          'zxcvbn',
        ],
      },
      {
        group: { en: 'Storage, Docs & Export', vi: 'Lưu trữ & Xuất dữ liệu' },
        items: [
          'SQLite 3 (Blind Storage)',
          'markdown-it-py',
          'QTextBrowser & QPdfWriter',
          'openpyxl + msoffcrypto-tool',
        ],
      },
      {
        group: { en: 'Quality & Packaging', vi: 'Kiểm định & Đóng gói' },
        items: ['PyInstaller (--onedir)', 'mypy (strict)', 'ruff', 'pytest', 'pytest-qt'],
      },
    ],
    keyDecisions: [
      {
        id: 'blind-sqlite-vs-sqlcipher',
        title: {
          en: 'Application-level SQLite Blind Storage over SQLCipher',
          vi: 'SQLite Blind Storage ở tầng ứng dụng thay cho SQLCipher',
        },
        decision: {
          en: 'Store encrypted entry JSON payloads in entries.encrypted_blob inside a standard SQLite 3 database with WAL, secure_delete=ON, and PRAGMA wal_checkpoint(TRUNCATE).',
          vi: 'Lưu payload JSON đã mã hóa trong cột entries.encrypted_blob trên SQLite 3 tiêu chuẩn với WAL, secure_delete=ON và PRAGMA wal_checkpoint(TRUNCATE).',
        },
        rationale: {
          en: 'Avoids native SQLCipher compilation/packaging complexity while preserving stdlib sqlite3.Connection.backup() atomicity and per-record AEAD key rotation.',
          vi: 'Tránh độ phức tạp biên dịch/đóng gói thư viện native SQLCipher, giữ nguyên khả năng backup nguyên tử của sqlite3 chuẩn và xoay vòng khóa AEAD theo từng bản ghi.',
        },
        tradeOff: {
          en: 'The .vault file carries a standard SQLite header with visible structural row counts and key_slots metadata, and search decrypts entries into RAM upon unlock.',
          vi: 'File .vault vẫn có header SQLite chuẩn (thấy được số dòng và metadata trong key_slots/vault_meta), và tìm kiếm cần giải mã danh sách vào RAM khi mở khóa.',
        },
        evidence:
          'src/sap/infrastructure/database/migrations.py; src/sap/infrastructure/database/sqlite_repo.py',
      },
      {
        id: 'envelope-dpapi-reauth',
        title: {
          en: 'Envelope Encryption with DPAPI Quick Unlock & 5-min re-auth',
          vi: 'Mã hóa phong bì kết hợp DPAPI Quick Unlock & xác thực lại 5 phút',
        },
        decision: {
          en: 'Separate KEK key_slots from a random 256-bit DEK and gate sensitive password/TOTP reveals after DPAPI unlock behind Master Password re-authentication every 300 seconds.',
          vi: 'Tách KEK trong key_slots khỏi DEK 256-bit ngẫu nhiên và yêu cầu xác thực lại Master Password mỗi 300 giây khi xem/sao chép mật khẩu hoặc TOTP sau mở khóa DPAPI.',
        },
        rationale: {
          en: 'Changing Master Password, Recovery Key, or Quick Unlock wraps only the DEK without re-encrypting every vault entry, while limiting exposure from unattended Windows sessions.',
          vi: 'Đổi Master Password, Recovery Key hay Quick Unlock chỉ bọc lại DEK mà không cần mã hóa lại toàn bộ entry, đồng thời giảm rủi ro nếu phiên Windows bị bỏ quên.',
        },
        tradeOff: {
          en: 'CPython immutable str/bytes objects remain in interpreter memory until GC despite ctypes.memset wiping mutable bytearray key buffers.',
          vi: 'Chuỗi str/bytes bất biến trong CPython vẫn tồn tại tới khi GC thu hồi dù các buffer bytearray chứa khóa được xóa bằng ctypes.memset.',
        },
        evidence:
          'src/sap/core/crypto/envelope.py; src/sap/application/auth_service.py; src/sap/infrastructure/os_security/win32_dpapi.py',
      },
      {
        id: 'pure-qt6-no-webengine',
        title: {
          en: 'Pure PySide6-Essentials + allowlist sanitizer instead of QtWebEngine',
          vi: 'Thuần PySide6-Essentials + bộ lọc XSS thay cho QtWebEngine',
        },
        decision: {
          en: 'Exclude QtWebEngine, QtPdf, QtQuick, and QtNetwork in PyInstaller; render Markdown via markdown-it-py allowlist sanitizer into QTextBrowser and QPdfWriter.',
          vi: 'Loại bỏ QtWebEngine, QtPdf, QtQuick và QtNetwork khỏi PyInstaller; render Markdown qua markdown-it-py có allowlist XSS vào QTextBrowser và QPdfWriter.',
        },
        rationale: {
          en: 'Shrinks the portable Windows bundle well under the 60 MB packaging gate and blocks script execution or remote tracking pixels in Markdown previews.',
          vi: 'Giữ gói portable Windows gọn dưới ngưỡng 60 MB và chặn thực thi script hoặc tải ảnh theo dõi từ xa trong Markdown preview.',
        },
        tradeOff: {
          en: 'Requires custom HTML table layout transforms to work around QTextBrowser CSS engine limitations.',
          vi: 'Cần bộ chuyển đổi bố cục HTML table tùy biến để khắc phục giới hạn CSS của QTextBrowser.',
        },
        evidence:
          'packaging/pyinstaller.spec; src/sap/apps/notepad/infrastructure/markdown_renderer.py',
      },
      {
        id: 'ast-module-isolation',
        title: {
          en: 'AST-enforced zero-bridge module isolation & loopback IPC',
          vi: 'Kiểm tra cách ly module bằng AST & IPC loopback thuần Python',
        },
        decision: {
          en: 'Enforce import isolation across Vault, Notepad, and Scratchpad with AST tests, and implement single-instance IPC over pure-Python 127.0.0.1 sockets with 256-bit HMAC tokens.',
          vi: 'Dùng test phân tích AST cấm import chéo giữa Vault, Notepad và Scratchpad; xử lý single-instance IPC qua socket 127.0.0.1 thuần Python kèm token 256-bit.',
        },
        rationale: {
          en: 'Prevents utility modules from accidentally reading decrypted Vault state and avoids bundling Qt6Network.dll.',
          vi: 'Ngăn các module tiện ích vô tình chạm vào dữ liệu Vault đã giải mã và tránh phải đóng gói thêm Qt6Network.dll.',
        },
        tradeOff: {
          en: 'Platform shell manages module lifecycle through explicit AppModulePort adapters.',
          vi: 'Shell nền tảng phải điều phối vòng đời từng module thông qua các adapter AppModulePort riêng biệt.',
        },
        evidence: 'tests/security/test_platform_isolation.py; src/sap/platform/ipc.py',
      },
    ],
    metrics: [
      {
        id: 'sap-cov-gate',
        value: '>= 95%',
        label: {
          en: 'CI coverage threshold (crypto + DB)',
          vi: 'Ngưỡng coverage CI (crypto + DB)',
        },
        source: {
          en: 'Configured gate (--cov-fail-under=95) in .github/workflows/ci.yml; not a live run report',
          vi: 'Ngưỡng cấu hình (--cov-fail-under=95) trong .github/workflows/ci.yml; không phải kết quả chạy trực tiếp',
        },
      },
      {
        id: 'sap-bundle-size',
        value: '~32.49 MB',
        label: {
          en: 'Documented portable ZIP (gate < 60 MB)',
          vi: 'Gói portable ZIP theo README (ngưỡng < 60 MB)',
        },
        source: {
          en: 'Documented build output in README.md; enforced MAX_BUNDLE_SIZE_MB = 60.0 in packaging/build.py',
          vi: 'Số liệu build ghi nhận trong README.md; ngưỡng kiểm tra MAX_BUNDLE_SIZE_MB = 60.0 ở packaging/build.py',
        },
      },
    ],
    testingScope: {
      en: 'CI workflow (.github/workflows/ci.yml on windows-latest) defines ruff, mypy --strict, unit/security/integration pytest suites with --cov-fail-under=95 on src/sap/core/crypto + src/sap/infrastructure/database, and frozen PyInstaller --smoke verification. This portfolio reports configured gates and documented snapshot specs rather than claiming live CI status.',
      vi: 'Workflow CI (.github/workflows/ci.yml trên windows-latest) cấu hình ruff, mypy --strict, bộ pytest unit/security/integration với ngưỡng --cov-fail-under=95 cho core/crypto + infrastructure/database và kiểm tra đóng gói PyInstaller --smoke. Portfolio chỉ nêu ngưỡng cấu hình và số liệu tài liệu hóa, không tuyên bố trạng thái CI đang xanh.',
    },
    repoUrl: 'https://github.com/ThanhQuy-coder/SAP',
    diagram: {
      variant: 'sap',
      title: {
        en: 'Envelope Encryption, Blind SQLite Storage & AST Module Isolation',
        vi: 'Mã hóa Phong bì, SQLite Blind Storage & Cách ly Module bằng AST',
      },
      caption: {
        en: 'Data Confidentiality Architecture: plaintext secrets live exclusively inside entries.encrypted_blob and protected RAM bytearrays. Select a node to verify its implementation.',
        vi: 'Kiến trúc Bảo mật Dữ liệu: bí mật chỉ tồn tại trong entries.encrypted_blob và bytearray được kiểm soát trên RAM. Chọn từng thành phần để xem chi tiết.',
      },
      nodes: [
        {
          id: 'unlock-inputs',
          label: '3 Unlock Paths',
          shortLabel: 'Password / Key / DPAPI',
          layer: { en: 'Authentication Inputs', vi: 'Đầu vào Mở khóa' },
          summary: {
            en: 'Master Password, 32-char Crockford Base32 Recovery Key, or Windows DPAPI Quick Unlock (.dpapi secret + 5m re-auth gate).',
            vi: 'Master Password, Recovery Key Crockford Base32 32 ký tự, hoặc Windows DPAPI Quick Unlock (kèm xác thực lại sau 5 phút).',
          },
          details: {
            en: [
              'Recovery unlock sets requires_password_reset=True forcing Master Password rotation',
              'DPAPI CryptUnprotectData wipes native buffers via ctypes.memset before LocalFree',
            ],
            vi: [
              'Mở khóa bằng Recovery Key bật cờ requires_password_reset=True bắt buộc đặt lại Master Password',
              'DPAPI CryptUnprotectData xóa vùng nhớ native qua ctypes.memset trước khi gọi LocalFree',
            ],
          },
          evidence:
            'src/sap/core/crypto/recovery.py; src/sap/infrastructure/os_security/win32_dpapi.py',
        },
        {
          id: 'argon2-kdf',
          label: 'Argon2id KDF',
          shortLabel: '64 MiB | t=3 | p=4',
          layer: { en: 'Key Derivation', vi: 'Dẫn xuất Khóa (KEK)' },
          summary: {
            en: 'Derives 32-byte Key Encryption Keys (KEK) per key slot using argon2-cffi Type.ID (64 MiB, t=3, p=4) and 16-byte CSPRNG salt.',
            vi: 'Dẫn xuất KEK 32 byte cho từng key_slot bằng argon2-cffi Type.ID (64 MiB, t=3, p=4) và salt CSPRNG 16 byte.',
          },
          details: {
            en: [
              'KDF parameters are serialized per key_slot in SQLite for forward algorithm upgrades',
              'KEK bytearray buffers are wiped immediately after wrapping or unwrapping DEK',
            ],
            vi: [
              'Tham số KDF được lưu theo từng key_slot trong SQLite để hỗ trợ nâng cấp thuật toán về sau',
              'Vùng đệm bytearray của KEK bị xóa ngay sau khi wrap hoặc unwrap DEK',
            ],
          },
          evidence: 'src/sap/core/crypto/kdf.py; src/sap/core/models/vault.py',
        },
        {
          id: 'aead-dek',
          label: '256-bit DEK & AEAD',
          shortLabel: 'AES-GCM / ChaCha20',
          layer: { en: 'Envelope Cipher Layer', vi: 'Tầng Mã hóa Dữ liệu (AEAD)' },
          summary: {
            en: 'Whitelists AES-256-GCM and ChaCha20-Poly1305 with fresh 12-byte nonces and canonical AAD binding vault_id, entry_id, and record_version.',
            vi: 'Chỉ cho phép AES-256-GCM và ChaCha20-Poly1305 với nonce 12 byte mới mỗi lần ghi và chuỗi AAD gắn vault_id, entry_id, record_version.',
          },
          details: {
            en: [
              'Prevents ciphertext swapping or version rollback attacks across entries and vaults',
              'Supports atomic DEK rotation and cipher migration via Re-encrypt All',
            ],
            vi: [
              'Chống hoán đổi bản mã giữa các bản ghi hoặc hạ phiên bản dữ liệu (rollback attack)',
              'Hỗ trợ xoay vòng DEK và chuyển đổi thuật toán đồng bộ qua Re-encrypt All',
            ],
          },
          evidence: 'src/sap/core/crypto/ciphers.py; src/sap/core/crypto/envelope.py',
          isBoundary: true,
        },
        {
          id: 'blind-sqlite',
          label: 'Blind SQLite (.vault)',
          shortLabel: 'encrypted_blob',
          layer: { en: 'Application-Level Blind Storage', vi: 'SQLite Blind Storage' },
          summary: {
            en: 'Standard SQLite 3 file with WAL, secure_delete=ON, and wal_checkpoint(TRUNCATE); all sensitive entry fields reside inside encrypted_blob.',
            vi: 'File SQLite 3 tiêu chuẩn dùng WAL, secure_delete=ON và wal_checkpoint(TRUNCATE); toàn bộ trường nhạy cảm nằm trong encrypted_blob.',
          },
          details: {
            en: [
              'Zero plaintext columns for entry title, category, username, password, URL, notes, or TOTP secret',
              'Automated .vault.bak backup before schema migrations plus threading.RLock + BEGIN IMMEDIATE writes',
            ],
            vi: [
              'Không có cột rõ nào cho tiêu đề, danh mục, tên đăng nhập, mật khẩu, URL, ghi chú hay TOTP secret',
              'Tự tạo bản sao lưu .vault.bak trước migration, khóa đồng thời bằng threading.RLock + BEGIN IMMEDIATE',
            ],
          },
          evidence:
            'src/sap/infrastructure/database/migrations.py; src/sap/infrastructure/database/sqlite_repo.py',
        },
        {
          id: 'os-guards',
          label: 'Win32 OS Guards',
          shortLabel: 'Clipboard + WTS + memset',
          layer: { en: 'Clipboard, Session & RAM Hygiene', vi: 'Bảo vệ Clipboard, Phiên & RAM' },
          summary: {
            en: 'Blocks Win+V Clipboard History & Cloud Clipboard, clears unchanged secrets after 20s via SHA-256 digest, and locks on Win+L or Sleep.',
            vi: 'Chặn lịch sử Win+V và Cloud Clipboard, tự xóa sau 20 giây theo SHA-256 và tự khóa khi Win+L hoặc Sleep.',
          },
          details: {
            en: [
              'Encrypted .xlsx export encrypts purely from io.BytesIO in RAM without touching %TEMP%',
              'SecretRedactionFilter masks 12 sensitive keys in rotating local logs',
            ],
            vi: [
              'Xuất .xlsx mã hóa trực tiếp từ io.BytesIO trên RAM, không ghi file tạm ra %TEMP%',
              'SecretRedactionFilter che 12 tên khóa nhạy cảm trong log cục bộ',
            ],
          },
          evidence:
            'src/sap/infrastructure/os_clipboard/win32_clipboard.py; win32_session.py; excel_exporter.py',
        },
        {
          id: 'isolated-modules',
          label: 'Notepad & Scratchpad',
          shortLabel: 'AST Zero-Bridge Modules',
          layer: { en: 'AST-Isolated Sibling Modules', vi: 'Module Cách ly bằng AST' },
          summary: {
            en: 'Markdown Notepad (atomic same-dir saves, XSS allowlist preview, QPdfWriter) and Dev Scratchpad remain accessible even while Vault locks.',
            vi: 'Markdown Notepad (ghi nguyên tử cùng thư mục, preview lọc XSS, QPdfWriter) và Dev Scratchpad tách biệt và không bị mất phiên khi Vault khóa.',
          },
          details: {
            en: [
              'tests/security/test_platform_isolation.py verifies zero cross-module imports at AST level',
              'Single-instance loopback IPC authenticates via ephemeral 127.0.0.1 port and 256-bit HMAC token',
            ],
            vi: [
              'tests/security/test_platform_isolation.py kiểm tra ở mức AST không cho phép import chéo giữa các module',
              'Single-instance IPC qua cổng 127.0.0.1 nội bộ xác thực bằng token ngẫu nhiên 256-bit',
            ],
          },
          evidence:
            'src/sap/apps/notepad/infrastructure/markdown_renderer.py; tests/security/test_platform_isolation.py',
        },
      ],
    },
  },
  {
    id: 'ppe-landing-page',
    slug: 'ppe-landing-page',
    title: 'PPE.LandingPage',
    category: {
      en: 'Static Web & Edge Catalog Delivery',
      vi: 'Web Tĩnh & Phân phối Danh mục Edge',
    },
    role: {
      en: 'Solo Developer (Personal Technical Project)',
      vi: 'Phát triển độc lập (Dự án kỹ thuật cá nhân)',
    },
    summary: {
      en: 'Static product showcase and searchable PPE catalog built with Blazor WebAssembly Standalone on .NET 10, serving 18 categories and 219 products from two-tier JSON assets on Cloudflare Pages with zero backend or database.',
      vi: 'Website giới thiệu và tra cứu danh mục PPE thuần tĩnh xây bằng Blazor WebAssembly Standalone trên .NET 10, phục vụ 18 nhóm danh mục và 219 sản phẩm từ JSON hai tầng trên Cloudflare Pages với không backend và không cơ sở dữ liệu.',
    },
    context: {
      en: 'Built as a standalone static web engineering project targeting zero server maintenance and fast repeat loads via edge caching.',
      vi: 'Xây dựng như một dự án web tĩnh độc lập hướng tới chi phí vận hành máy chủ bằng 0 và tốc độ tải lại nhanh nhờ bộ nhớ đệm tại edge.',
    },
    problem: {
      en: 'Delivering a multi-category, searchable, paginated catalog of 219 items with shareable filter links and detail pages without provisioning a backend API or database server.',
      vi: 'Cung cấp danh mục 219 sản phẩm đa danh mục có tìm kiếm, phân trang, link lọc chia sẻ được và trang chi tiết mà không cần vận hành backend API hay cơ sở dữ liệu.',
    },
    solution: {
      en: 'Split static catalog payloads into a lightweight summary JSON for the landing view and a lazily loaded normalized dataset for the catalog, combined with in-memory LINQ filtering, URL query-string state sync, 16-item pagination, and Cloudflare Pages cache rules.',
      vi: 'Tách dữ liệu JSON tĩnh thành file tóm tắt nhẹ cho trang chủ và file dữ liệu đầy đủ tải lười cho trang danh mục, kết hợp lọc LINQ trên bộ nhớ, đồng bộ query string trên URL, phân trang 16 mục/trang và cấu hình cache trên Cloudflare Pages.',
    },
    architectureSummary: {
      en: 'Pure client-side Blazor WebAssembly (.NET 10) app with InvariantGlobalization and disabled timezone data to trim runtime size. ProductCatalogService deduplicates concurrent HttpClient fetches and caches snapshots per session, while Cloudflare Pages serves fingerprinted /_framework/* assets immutably and falls back to index.html for SPA routes.',
      vi: 'Ứng dụng Blazor WebAssembly (.NET 10) thuần phía client, bật InvariantGlobalization và tắt dữ liệu múi giờ để giảm dung lượng runtime. ProductCatalogService chống gọi trùng fetch trong phiên, còn Cloudflare Pages phục vụ bất biến /_framework/* và fallback index.html cho các route SPA.',
    },
    workflowTitle: {
      en: 'Static Catalog & Edge Delivery Pipeline',
      vi: 'Luồng Dữ liệu Tĩnh & Phân phối qua Edge',
    },
    workflowSteps: {
      en: [
        'Landing boot loads compact home_catalog.json (18 categories + 8 featured items) while skipping the full 4,641-line catalog',
        'Entering /san-pham or /san-pham/{Id} lazily fetches and caches normalized_products.json (219 products across 18 groups)',
        'Client filtering runs case-insensitive search and category matching with ?category=&q= query string sync and 16-item pagination',
        'Product detail route /san-pham/{Id} filters unconfirmed placeholder specs, loads fallback SVG on image error, and renders 4 related items',
      ],
      vi: [
        'Trang chủ chỉ tải file home_catalog.json gọn nhẹ (18 danh mục + 8 sản phẩm nổi bật) thay vì nạp toàn bộ file 4.641 dòng',
        'Khi vào /san-pham hoặc /san-pham/{Id}, dịch vụ tải lười và cache trong phiên file normalized_products.json (219 sản phẩm / 18 nhóm)',
        'Bộ lọc phía client tìm kiếm và lọc danh mục không phân biệt hoa thường, đồng bộ query string ?category=&q= và phân trang 16 sản phẩm/trang',
        'Trang chi tiết /san-pham/{Id} ẩn các thông số chưa cập nhật, dùng SVG dự phòng khi lỗi ảnh và gợi ý tối đa 4 sản phẩm cùng nhóm',
      ],
    },
    highlights: {
      en: [
        'Zero backend and zero database: all catalog, routing, and inquiry fallbacks execute statically in the browser',
        'Two-tier JSON split + in-flight Task deduplication keeps initial landing payload lean',
        'Tiered Cloudflare Pages _headers caches fingerprinted WASM runtime bundles for 1 year (immutable)',
      ],
      vi: [
        'Hoàn toàn không có backend và không có cơ sở dữ liệu: toàn bộ danh mục, điều hướng và biểu mẫu chạy tĩnh tại trình duyệt',
        'Tách JSON hai tầng kết hợp gộp Task đang tải giúp giảm tải dữ liệu khi mở trang chủ',
        'Cấu hình _headers phân tầng trên Cloudflare Pages lưu đệm bất biến 1 năm cho gói runtime WASM có fingerprint',
      ],
    },
    techStack: [
      {
        group: { en: 'Runtime & Framework', vi: 'Runtime & Framework' },
        items: ['.NET 10', 'Blazor WebAssembly Standalone', 'C#', 'Razor Components'],
      },
      {
        group: { en: 'Data & Routing', vi: 'Dữ liệu & Điều hướng' },
        items: [
          'Two-tier Static JSON',
          'ProductCatalogService',
          'Query String (?category=&q=)',
          '16-Item Pagination',
        ],
      },
      {
        group: { en: 'UI & Styling', vi: 'Giao diện & CSS' },
        items: ['Bootstrap 5', 'Custom CSS Tokens', 'IntersectionObserver', 'Dynamic HeadContent'],
      },
      {
        group: { en: 'Static Hosting', vi: 'Triển khai Tĩnh' },
        items: ['Cloudflare Pages', 'wwwroot/_headers', 'robots.txt & sitemap.xml'],
      },
    ],
    keyDecisions: [
      {
        id: 'static-blazor-vs-cms',
        title: {
          en: 'Static Blazor WASM + JSON over backend CMS & database',
          vi: 'Blazor WASM + JSON tĩnh thay cho hệ thống CMS có backend/DB',
        },
        decision: {
          en: 'Publish a purely static Blazor WebAssembly Standalone app backed by JSON files with InvariantGlobalization=true and BlazorEnableTimeZoneSupport=false.',
          vi: 'Xuất bản ứng dụng Blazor WebAssembly Standalone thuần tĩnh dùng file JSON, bật InvariantGlobalization=true và tắt TimeZoneSupport.',
        },
        rationale: {
          en: 'Eliminates backend hosting costs and database maintenance while keeping the UI and data strongly typed in C#/.NET 10.',
          vi: 'Loại bỏ chi phí máy chủ backend và vận hành cơ sở dữ liệu trong khi giữ nguyên kiểm soát kiểu mạnh bằng C#/.NET 10.',
        },
        tradeOff: {
          en: 'Initial cold boot carries the .NET WASM runtime payload, catalog updates require redeploying static assets, and contact actions remain client-side only.',
          vi: 'Lần tải đầu cần nạp runtime .NET WASM, cập nhật sản phẩm phải deploy lại bản tĩnh và không có endpoint xử lý form phía server.',
        },
        evidence: 'PPE.LandingPage.csproj; Program.cs; Components/Sections/ContactSection.razor',
      },
      {
        id: 'two-tier-json-split',
        title: {
          en: 'Two-tier JSON payload split & in-flight request deduplication',
          vi: 'Tách JSON 2 tầng & gộp request trùng trong phiên',
        },
        decision: {
          en: 'Serve home_catalog.json for the landing page and lazily fetch normalized_products.json once per WASM session inside ProductCatalogService.',
          vi: 'Dùng home_catalog.json cho trang chủ và chỉ tải lười normalized_products.json một lần mỗi phiên trong ProductCatalogService.',
        },
        rationale: {
          en: 'Avoids downloading and parsing all 219 product records on the home page and prevents duplicate parallel HTTP calls between layout and page init.',
          vi: 'Tránh tải và phân tích toàn bộ 219 sản phẩm ngay tại trang chủ, đồng thời tránh gọi trùng HTTP giữa layout và page khi khởi tạo.',
        },
        tradeOff: {
          en: 'Both JSON files must stay manually synchronized when catalog records change because no build-time generator script sits in the repository.',
          vi: 'Hai file JSON cần được đồng bộ thủ công khi sửa danh mục vì repository chưa có script tự sinh lại file tóm tắt.',
        },
        evidence:
          'Services/ProductCatalogService.cs; wwwroot/data/home_catalog.json; wwwroot/data/normalized_products.json',
      },
      {
        id: 'client-filter-url-sync',
        title: {
          en: 'In-memory filtering, 16-item pagination & query-string scope',
          vi: 'Lọc trên RAM, phân trang 16 mục & đồng bộ query string',
        },
        decision: {
          en: 'Filter 219 normalized products via LINQ, paginate at PageSize = 16, and persist category/search selection to ?category=&q= via Navigation.NavigateTo(..., replace: true).',
          vi: 'Lọc 219 sản phẩm đã chuẩn hóa bằng LINQ, chia trang cố định 16 mục/trang và đồng bộ bộ lọc qua ?category=&q= với replace: true.',
        },
        rationale: {
          en: 'Delivers instant client filtering without server round-trips and enables deep-linked category/search URLs without polluting browser history.',
          vi: 'Phản hồi lọc tức thì không cần gọi API và hỗ trợ chia sẻ link lọc theo danh mục mà không làm rác lịch sử trình duyệt.',
        },
        tradeOff: {
          en: 'Live typing updates results in memory without updating ?q= until category selection/reset, and page number resets to 1 on reload.',
          vi: 'Gõ từ khóa lọc ngay trên giao diện nhưng chưa đẩy ?q= lên URL cho đến khi đổi/đặt lại danh mục, và số trang không lưu trên URL.',
        },
        evidence:
          'Pages/Products.razor; Models/ProductModels.cs (ConfirmedAttributes, NormalizeImagePath)',
      },
      {
        id: 'cloudflare-headers-spa',
        title: {
          en: 'Cloudflare Pages tiered _headers & omitted 404.html fallback',
          vi: 'Cấu hình _headers phân tầng trên Cloudflare Pages & SPA fallback',
        },
        decision: {
          en: 'Define tiered Cache-Control rules in wwwroot/_headers and intentionally omit 404.html so Cloudflare Pages serves index.html for client-side routes.',
          vi: 'Thiết lập Cache-Control phân tầng trong wwwroot/_headers và chủ đích bỏ 404.html để Cloudflare Pages trả index.html cho các route SPA.',
        },
        rationale: {
          en: 'Caches fingerprinted /_framework/* assets for 1 year (immutable) while revalidating index.html, CSS, and JS so deployments propagate cleanly.',
          vi: 'Lưu đệm bất biến 1 năm cho gói /_framework/* có fingerprint trong khi vẫn kiểm tra lại index.html, CSS và JS sau mỗi lần deploy.',
        },
        tradeOff: {
          en: 'Pure CSR Blazor WASM without prerendering means crawlers that do not execute WebAssembly only read static index.html metadata.',
          vi: 'Blazor WASM CSR thuần chưa prerender khiến crawler không chạy WebAssembly chỉ đọc được metadata tĩnh từ index.html.',
        },
        evidence: 'wwwroot/_headers; README.md (Cloudflare Pages deployment section)',
      },
    ],
    metrics: [
      {
        id: 'ppe-categories',
        value: '18',
        label: { en: 'Category groups', vi: 'Nhóm danh mục' },
        source: {
          en: 'Verified count (category-001..category-018) in wwwroot/data/normalized_products.json & README.md',
          vi: 'Đếm trực tiếp (category-001..category-018) trong wwwroot/data/normalized_products.json & README.md',
        },
      },
      {
        id: 'ppe-products',
        value: '219',
        label: { en: 'Catalog products', vi: 'Sản phẩm danh mục' },
        source: {
          en: 'Verified count (product-0001..product-0219) in wwwroot/data/normalized_products.json & README.md',
          vi: 'Đếm trực tiếp (product-0001..product-0219) trong wwwroot/data/normalized_products.json & README.md',
        },
      },
      {
        id: 'ppe-page-size',
        value: '16',
        label: { en: 'Items per catalog page', vi: 'Sản phẩm mỗi trang' },
        source: {
          en: 'PageSize = 16 constant verified in Pages/Products.razor & README.md',
          vi: 'Hằng số PageSize = 16 xác minh tại Pages/Products.razor & README.md',
        },
      },
    ],
    testingScope: {
      en: 'No automated test project exists in PPE.LandingPage; catalog counts (18 categories, 219 products), 16-item pagination, query-string behavior, and Cloudflare _headers rules were verified directly against repository source and JSON data.',
      vi: 'Repository PPE.LandingPage chưa có project test tự động; toàn bộ số liệu danh mục (18 nhóm, 219 sản phẩm), phân trang 16 mục, xử lý query string và _headers Cloudflare được kiểm chứng trực tiếp từ mã nguồn và file JSON.',
    },
    repoUrl: 'https://github.com/ThanhQuy-coder/PPE.LandingPage',
    diagram: {
      variant: 'ppe-landing-page',
      title: {
        en: 'Two-Tier Static JSON & Cloudflare Pages Edge Architecture',
        vi: 'Kiến trúc JSON Hai Tầng & Phân phối Tĩnh Cloudflare Pages',
      },
      caption: {
        en: 'Pure static Blazor WebAssembly SPA with zero backend or database. Select any node to inspect verified implementation details.',
        vi: 'Ứng dụng Blazor WebAssembly SPA thuần tĩnh, không backend và không cơ sở dữ liệu. Chọn từng khối để xem chi tiết.',
      },
      nodes: [
        {
          id: 'cf-edge',
          label: 'Cloudflare Pages Edge',
          shortLabel: 'Tiered _headers + SPA',
          layer: { en: 'Static CDN & Cache Rules', vi: 'CDN Tĩnh & Quy tắc Cache' },
          summary: {
            en: 'Serves dist/wwwroot statically with tiered _headers caching and automatic SPA fallback to index.html.',
            vi: 'Phục vụ tĩnh dist/wwwroot với quy tắc _headers phân tầng và tự động fallback về index.html cho SPA route.',
          },
          details: {
            en: [
              '/_framework/* cached public, max-age=31536000, immutable with fingerprinted runtime files',
              '/ and /index.html served with no-cache, must-revalidate; 404.html omitted for SPA deep links',
            ],
            vi: [
              '/_framework/* lưu đệm 1 năm (immutable) kèm fingerprint trên file runtime',
              '/ và /index.html cấu hình no-cache, must-revalidate; bỏ 404.html để giữ route SPA',
            ],
          },
          evidence: 'wwwroot/_headers; README.md',
          isBoundary: true,
        },
        {
          id: 'blazor-wasm',
          label: 'Blazor WASM (.NET 10)',
          shortLabel: 'Zero Backend / DB',
          layer: { en: 'Client Runtime & Router', vi: 'Runtime Trình duyệt & Router' },
          summary: {
            en: 'Microsoft.NET.Sdk.BlazorWebAssembly client app with InvariantGlobalization=true and FocusOnNavigate routing.',
            vi: 'Ứng dụng Blazor WebAssembly Standalone bật InvariantGlobalization=true và điều hướng FocusOnNavigate.',
          },
          details: {
            en: [
              'Zero backend API or database registered in Program.cs (only HttpClient and scoped ProductCatalogService)',
              'Routes /, /san-pham, /san-pham/{Id}, and NotFound fallback',
            ],
            vi: [
              'Program.cs chỉ đăng ký HttpClient và ProductCatalogService, hoàn toàn không có backend hay DB',
              'Các route /, /san-pham, /san-pham/{Id} và trang NotFound',
            ],
          },
          evidence: 'PPE.LandingPage.csproj; Program.cs; App.razor',
        },
        {
          id: 'json-tier',
          label: 'Two-Tier Static JSON',
          shortLabel: '18 groups / 219 items',
          layer: { en: 'Static Data Store', vi: 'Dữ liệu JSON Hai Tầng' },
          summary: {
            en: 'Splits lightweight home_catalog.json (18 categories, 8 featured items) from full normalized_products.json (219 products).',
            vi: 'Tách home_catalog.json nhẹ (18 danh mục, 8 nổi bật) khỏi file đầy đủ normalized_products.json (219 sản phẩm).',
          },
          details: {
            en: [
              'ProductCatalogService deduplicates concurrent initialization fetches and caches snapshots in memory',
              'Static /data/* assets cached for 1 hour via _headers',
            ],
            vi: [
              'ProductCatalogService gộp request đồng thời khi khởi tạo và cache snapshot trong phiên',
              'Tài nguyên /data/* được cấu hình cache 1 giờ trong _headers',
            ],
          },
          evidence:
            'Services/ProductCatalogService.cs; wwwroot/data/home_catalog.json; normalized_products.json',
        },
        {
          id: 'catalog-filter',
          label: 'Catalog & Query Sync',
          shortLabel: '?category=&q= | 16/pg',
          layer: { en: 'Client Search & Pagination', vi: 'Tìm kiếm & Phân trang Client' },
          summary: {
            en: 'In-memory LINQ search + category filter across 219 items with PageSize = 16 pagination and ?category=&q= URL sync.',
            vi: 'Tìm kiếm và lọc danh mục trên 219 sản phẩm bằng LINQ, phân trang PageSize = 16 và đồng bộ ?category=&q= lên URL.',
          },
          details: {
            en: [
              'SelectCategory & ResetFilters call Navigation.NavigateTo(..., replace: true) without polluting history',
              'In-memory _currentPage resets to 1 on filter change or reload',
            ],
            vi: [
              'SelectCategory và ResetFilters gọi Navigation.NavigateTo(..., replace: true) không làm dày lịch sử duyệt',
              'Biến _currentPage giữ trên bộ nhớ và đặt lại về 1 khi đổi bộ lọc hoặc tải lại trang',
            ],
          },
          evidence: 'Pages/Products.razor',
        },
        {
          id: 'detail-view',
          label: 'Product Detail & Hygiene',
          shortLabel: '/san-pham/{Id} + SVG Fallback',
          layer: { en: 'Normalization & Fallback', vi: 'Chuẩn hóa Dữ liệu & Dự phòng' },
          summary: {
            en: 'Case-insensitive lookup on /san-pham/{Id} rendering confirmed specs, multi-image switcher, and up to 4 related products.',
            vi: 'Tra cứu theo Id tại /san-pham/{Id}, lọc bỏ thông số chưa xác nhận, chuyển ảnh và gợi ý 4 sản phẩm cùng nhóm.',
          },
          details: {
            en: [
              'ProductItem.NormalizeImagePath resolves relative paths and falls back to placeholder-product.svg',
              'ConfirmedAttributes hides placeholder strings and injects dynamic HeadContent SEO tags',
            ],
            vi: [
              'ProductItem.NormalizeImagePath chuẩn hóa đường dẫn ảnh và dùng placeholder-product.svg khi lỗi',
              'ConfirmedAttributes ẩn các chuỗi tạm và cập nhật thẻ HeadContent động',
            ],
          },
          evidence: 'Pages/ProductDetail.razor; Models/ProductModels.cs',
        },
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}

export function isProjectSlug(slug: string): slug is ProjectSlug {
  return projects.some((project) => project.slug === slug);
}
