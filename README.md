# MinJun Shin · Portfolio

개인 포트폴리오 사이트입니다. 메인 페이지와 프로젝트 상세(무빙, 공부의 숲, 독스루)를 포함합니다.

## 구성

- **메인** — Hero, Work Experience, About, Tech Stack, Experience, Projects, Footer
- **프로젝트 목록** (`/projects`) — 프로젝트 카드 그리드
- **프로젝트 상세** (`/projects/moving`, `/projects/studyforest`, `/projects/docthrough`) — 개요, 기여, 트러블슈팅, 회고, 팀원 피어 리뷰, 기술 스택, 목차(TOC)

## 업무 경험과 사례

백엔드의 `work` 마이그레이션과 API가 적용된 환경에서 사용합니다. 어드민의 **프로젝트 · 업무 경험 → 새 업무 경험**으로 등록합니다. 기존 **새 프로젝트**는 단일 상세 페이지를 유지합니다.

- `/projects/[slug]`에서 소개, 역할 변화, 성과, 서비스 구조, 공개 사례, 기술 스택, 회고 중 입력한 섹션만 표시합니다.
- `/projects/[slug]/[caseSlug]`에서 각 사례를 읽습니다. **사례 공개**와 하단 **공개**를 모두 선택하고 저장해야 목록과 본문이 노출됩니다. 홈 카드는 **홈에 표시**로 설정합니다.
- 각 본문에 줄바꿈과 **강조**를 사용할 수 있습니다. 서비스 구조와 사례 본문은 이미지 경로와 대체 텍스트를 지원합니다. 모든 사례와 본문을 포함한 저장 요청 크기는 1MB까지입니다.

## 기술 스택

- **Framework** — Next.js 16 (App Router)
- **UI** — React 19, Tailwind CSS 4, shadcn/ui, Ant Design Icons
- **기타** — TypeScript, tech-stack-icons, Sonner (toast)

## 로컬 실행

이 프로젝트는 **pnpm**을 패키지 매니저로 사용합니다.

```bash
# 의존성 설치
pnpm install

# 개발 서버 (http://localhost:3000)
pnpm dev
```

## 관리자

`/admin/login`에서 백엔드에 등록된 관리자 계정으로 로그인합니다. 토큰은 `localStorage`에 저장하며, `/admin` 하위 화면은 토큰 유무를 확인하고 백엔드가 관리자 API 요청마다 인증합니다. 401 응답 또는 다른 탭의 로그아웃 시 토큰과 관리자 캐시를 지웁니다.

`.env.local`에 백엔드의 API 주소를 설정하세요. 주소에는 `/api/v1`까지 포함합니다.

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
```

프론트는 기본 3000번 포트를 사용합니다. 백엔드는 별도 포트(예: `PORT=3001`)로 실행하고 `CORS_ORIGINS`에 프론트의 정확한 origin을 허용해야 합니다. 관리자 계정 생성과 DB 초기화는 백엔드의 기존 절차를 따릅니다.

사이트 콘텐츠가 비어 있으면 관리자 **사이트** 메뉴에서 내용을 입력하고 **사이트 콘텐츠 등록**을 선택합니다.

관리 화면: 사이트 문구, 프로젝트(케이스 스터디·변경 기록 포함), 경력·활동, 기술 그룹, 비밀번호. 콘텐츠 생성·수정·영구 삭제·공개 설정·표시 순서 변경을 지원하며 버전 충돌 시 작성 내용을 보존합니다. 이미지는 업로드 대신 기존 경로나 URL을 입력합니다. Query Devtools는 개발 모드에서 표시합니다.

공개 화면은 브라우저에서 TanStack Query와 Axios로 데이터를 조회합니다. 개발자 도구의 Network → Fetch/XHR에서 요청을 확인할 수 있습니다. 공개 요청에는 관리자 토큰을 보내지 않습니다.

관리자에서 저장한 뒤 공개 화면을 새로고침하거나 탭으로 돌아오면 최신 정보를 조회합니다. 공개된 프로젝트 중 홈 표시를 켠 항목만 홈에 보입니다. 상세 없음은 목록에만 등록되며 케이스 스터디와 변경 기록은 /projects/[slug]에서 열립니다. 비공개 프로젝트는 API에서 404를 반환합니다. 비공개 또는 상세가 없는 프로젝트는 브라우저에서 404 화면을 표시합니다. 기존 /projects/etc/openclaw 주소는 /projects/openclaw로 이동합니다.

## 스크립트

| 명령어        | 설명               |
| ------------- | ------------------ |
| `pnpm dev`    | 개발 서버 실행     |
| `pnpm build`  | 프로덕션 빌드      |
| `pnpm start`  | 빌드 결과물 실행   |
| `pnpm lint`   | ESLint 실행        |
| `pnpm format` | Prettier 포맷 적용 |

## 프로젝트 구조 (요약)

```
src/
├── app/              # 라우트·레이아웃
├── components/       # 공통·홈·프로젝트 컴포넌트
├── views/            # 목록 및 상세 템플릿
├── constants/        # 쿼리 키와 어드민 입력 설정
├── hooks/            # TanStack Query 훅
├── services/         # 공개 및 관리자 API 호출
└── lib/              # Axios 설정, 유틸
```

배포는 Vercel 등 Next.js 호환 플랫폼에서 빌드 후 배포하면 됩니다.

---

© 2026 MinJun Shin. All rights reserved.
