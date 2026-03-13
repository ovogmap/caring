# apps/web

회원가입 화면을 구현한 Next.js 프론트엔드 앱입니다.

## 기술 스택

| 분류 | 라이브러리 |
|------|-----------|
| 프레임워크 | Next.js 14 (App Router) |
| 언어 | TypeScript |
| 스타일링 | Tailwind CSS, shadcn/ui |
| 폼 관리 | react-hook-form |
| 유효성 검사 | zod + @hookform/resolvers |
| 서버 상태 | TanStack Query (@tanstack/react-query) |
| 토스트 알림 | sonner |

## 시작하기

```bash
# 의존성 설치 (루트에서)
pnpm install

# 환경 변수 설정
cp apps/web/.env.local.example apps/web/.env.local
# .env.local의 NEXT_PUBLIC_API_URL을 백엔드 서버 주소로 설정

# 개발 서버 실행
pnpm --filter web dev
```

개발 서버: [http://localhost:3000](http://localhost:3000)

## 환경 변수

`apps/web/.env.local` 파일을 생성하고 아래 값을 설정합니다.

| 변수명 | 설명 | 기본값 |
|--------|------|--------|
| `NEXT_PUBLIC_API_URL` | 백엔드 API 서버 주소 | `http://localhost:4000` |

## 디렉토리 구조

```
apps/web/
├── app/
│   ├── layout.tsx           # 루트 레이아웃
│   ├── page.tsx             # 홈 화면
│   └── signup/
│       ├── page.tsx         # 회원가입 페이지
│       └── _block/          # 회원가입 페이지 전용 모듈
│           ├── schema.ts    # zod 유효성 검사 스키마
│           ├── actions/     # API 호출 함수
│           │   ├── constants.ts
│           │   ├── checkUserId/   # 아이디 중복 확인
│           │   └── signup/        # 회원가입
│           └── components/  # 폼 필드 컴포넌트
│               ├── Header.tsx
│               ├── Footer.tsx
│               ├── UserIdField.tsx
│               ├── PasswordField.tsx
│               ├── ConfirmPasswordField.tsx
│               ├── GenderRadioField.tsx
│               └── MbtiField.tsx
├── components/
│   ├── providers.tsx        # QueryClient, ThemeProvider, Toaster
│   └── ui/                  # shadcn/ui 기반 공통 컴포넌트
└── lib/
    └── utils.ts             # cn 유틸리티
```

## 회원가입 기능

### 유효성 검사 규칙

| 필드 | 규칙 |
|------|------|
| 아이디 | 영문 + 숫자 포함, 20자 이내 |
| 비밀번호 | 대문자 + 소문자 + 숫자 + 특수문자 포함, 20자 이내 |
| 비밀번호 확인 | 비밀번호와 동일, 동일 규칙 적용 |
| 성별 | MALE / FEMALE 중 선택 |
| MBTI | `[EI][NS][FT][PJ]` 형식 (예: ENFP, ISTJ) |

유효성 검사는 제출(submit) 시점에 수행됩니다 (`mode: "onSubmit"`).

### 아이디 중복 확인 흐름

1. 아이디 입력 후 **중복확인** 버튼 클릭
2. 아이디 유효성 검사 통과 시 `GET /users/check-id/:userId` 호출
3. 사용 가능 여부를 필드 하단 메시지로 안내
4. 아이디를 수정하면 중복확인 상태가 초기화됨
5. 중복확인을 완료하지 않으면 폼 제출 불가

### API 연동

| 기능 | 메서드 | 엔드포인트 |
|------|--------|-----------|
| 아이디 중복 확인 | GET | `/users/check-id/:userId` |
| 회원가입 | POST | `/signup` |
