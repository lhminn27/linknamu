@AGENTS.md

# 링크나무 (Link in Bio 서비스)

## 프로젝트 개요
Linktree처럼 내 모든 링크를 한 페이지에 모아 두고 하나의 URL로 공유할 수 있는 서비스입니다.
상세 요구사항은 @PRD.md, 화면 구성은 wireframe.png 를 참고하세요.

## 기술 스택
- Next.js 16 (App Router)
- Tailwind CSS
- MongoDB Atlas (클릭 수 저장)
- Vercel (배포)

## 주요 기능
- 프로필 표시 (이름, 소개, 사진)
- 링크 카드 목록
- 링크 클릭 수 집계

## 주요 명령어
- 개발 서버: `npm run dev`
- 빌드: `npm run build`
- 린트: `npm run lint`

## 폴더 구조
- `src/data/profile.ts` — 프로필·링크 데이터 (내용 수정은 여기서)
- `src/components/` — UI 컴포넌트 (ProfileHeader, LinkCard)
- `src/app/go/[id]/route.ts` — 클릭 수 기록 후 실제 URL로 리다이렉트
- `src/app/api/stats/route.ts` — 링크별 클릭 수 조회 API
- `src/lib/` — MongoDB 연결, 클릭 수 집계 로직

## 코드 규칙
- TypeScript 사용
- 컴포넌트는 src/components/ 아래에 작성
- 환경 변수는 .env.local 에 저장 (절대 커밋하지 않음). 필요한 키는 .env.example 참고
- 모바일 우선 반응형 디자인
- 링크 카드는 next/link 대신 <a> 사용 (prefetch로 클릭 수가 잘못 올라가는 것 방지)
