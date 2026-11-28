# 🌳 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다.

## 실행 방법

1. [Node.js](https://nodejs.org) LTS 버전을 설치합니다.
2. 이 폴더에서 패키지를 설치하고 개발 서버를 켭니다.

   ```bash
   npm install
   npm run dev
   ```

3. 브라우저에서 http://localhost:3000 을 엽니다.

## 클릭 수 집계 켜기 (MongoDB Atlas)

1. `.env.local.example`을 복사해 `.env.local`로 이름을 바꿉니다.
2. MongoDB Atlas 연결 문자열을 `MONGODB_URI`에 넣고 개발 서버를 다시 켭니다.

`MONGODB_URI`를 비워 두면 클릭 수 없이 페이지만 동작합니다.

## 프로필 · 링크 수정

`src/data/profile.ts`만 고치면 됩니다. 프로필 사진은 `public/profile.jpg`입니다.

## 폴더 구조

```
src/
├── app/
│   ├── api/click/route.ts   클릭 수 조회(GET) · 기록(POST)
│   ├── layout.tsx           공통 레이아웃, 다크모드 초기화
│   ├── page.tsx             메인 페이지
│   └── globals.css
├── components/
│   ├── Profile.tsx          프로필 사진 · 이름 · 소개
│   ├── LinkList.tsx         링크 목록 + 클릭 수 집계
│   ├── LinkCard.tsx         링크 카드 한 장
│   ├── LinkIcon.tsx         Instagram · 네이버 · 이메일 아이콘
│   └── ThemeToggle.tsx      다크모드 토글
├── data/profile.ts          프로필 · 링크 데이터
└── lib/mongodb.ts           MongoDB 연결
```
