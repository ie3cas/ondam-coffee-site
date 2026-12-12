# React 프로젝트 파일 안내

이 프로젝트는 **React**로 화면을 만들고 **Vite**로 개발 서버 실행과 빌드를 처리합니다. 각 화면은 역할별 컴포넌트 파일로 나뉘어 있습니다. 문구나 메뉴 데이터는 `src/data/siteContent.js`에서, 화면 구성은 `src/components/sections/` 안에서 수정할 수 있습니다.

## 폴더와 파일

```text
react/
├─ .github/
│  └─ workflows/
│     └─ deploy.yml
├─ public/
│  ├─ favicon.svg
│  └─ icons.svg
├─ src/
│  ├─ assets/
│  │  ├─ hero.png
│  │  ├─ react.svg
│  │  └─ vite.svg
│  ├─ components/
│  │  ├─ layout/
│  │  │  ├─ SiteFooter.jsx
│  │  │  └─ SiteHeader.jsx
│  │  ├─ menu/
│  │  │  └─ MenuCard.jsx
│  │  ├─ sections/
│  │  │  ├─ ContactSection.jsx
│  │  │  ├─ FranchiseSection.jsx
│  │  │  ├─ HeroSlide.jsx
│  │  │  ├─ HeroSection.jsx
│  │  │  ├─ MenuSection.jsx
│  │  │  ├─ StepsSection.jsx
│  │  │  └─ StorySection.jsx
│  │  └─ ui/
│  │     ├─ BrandLogo.jsx
│  │     ├─ ButtonLink.jsx
│  │     ├─ Eyebrow.jsx
│  │     └─ SectionKicker.jsx
│  ├─ data/
│  │  └─ siteContent.js
│  ├─ App.css
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ index.html
├─ package.json
├─ package-lock.json
├─ vite.config.js
├─ .oxlintrc.json
├─ .gitignore
├─ README.md
├─ PROJECT_GUIDE.md
├─ node_modules/   (설치된 패키지, 자동 생성)
└─ dist/           (빌드 결과물, 자동 생성)
```

### 프로젝트 최상위

- **`index.html`** — 브라우저가 처음 여는 HTML 문서입니다. `<div id="root"></div>`가 React 화면이 들어갈 자리이며, `src/main.jsx`를 불러옵니다.
- **`package.json`** — 프로젝트 정보, 설치할 패키지, 실행 명령을 관리합니다. React, Swiper, Motion 같은 라이브러리와 `npm run dev`, `npm run build`, `npm run lint` 명령도 여기에 정의되어 있습니다.
- **`package-lock.json`** — 설치된 패키지의 정확한 버전을 기록합니다. 직접 편집하기보다 `npm install`이 관리하도록 둡니다.
- **`vite.config.js`** — Vite 설정 파일입니다. 로컬과 GitHub Pages에서 사용할 기본 경로를 구분합니다.
- **`.github/workflows/deploy.yml`** — `main` 브랜치에 push하면 프로젝트를 빌드하고 GitHub Pages에 배포합니다.
- **`.oxlintrc.json`** — Oxlint 코드 검사 규칙을 설정합니다.
- **`.gitignore`** — Git에 올리지 않을 파일과 폴더를 정합니다. 예를 들어 `node_modules/`와 `dist/`는 여기에 제외되어 있습니다.
- **`README.md`** — Vite가 제공한 기본 템플릿 안내입니다.
- **`PROJECT_GUIDE.md`** — 이 프로젝트의 폴더와 파일을 설명하는 안내서입니다.

### `src/` — 직접 개발하는 React 코드

- **`main.jsx`** — React 앱의 시작점입니다. `index.html`의 `root` 요소를 찾아 `App` 컴포넌트를 화면에 표시하고, 전역 스타일인 `index.css`를 불러옵니다.
- **`App.jsx`** — 페이지 조립 지점입니다. 헤더, 각 섹션, 푸터 컴포넌트를 순서대로 배치하고, `MotionConfig`로 시스템의 동작 줄이기 설정을 존중합니다.
- **`App.css`** — 카페 페이지 컴포넌트에 적용하는 스타일입니다. 스타일 규칙은 클래스 이름을 기준으로 관리합니다.
- **`index.css`** — 앱 전체에 적용되는 기본 스타일과 전역 CSS 변수를 담습니다.
- **`assets/`** — 코드에서 불러와 사용하는 이미지나 아이콘 파일을 두는 곳입니다. 현재 남아 있는 이미지와 로고 파일은 Vite 시작 템플릿에서 온 리소스이며, 카페 페이지에서는 사용하지 않습니다.
- **`components/layout/`** — 사이트 전체에서 사용하는 헤더와 푸터입니다.
- **`components/sections/`** — 메인 화면의 히어로, 브랜드 소개, 메뉴, 창업 안내, 절차, 문의 섹션입니다. 각 섹션은 별도 파일로 관리합니다.
- **`HeroSection.jsx`**, **`HeroSlide.jsx`** — 첫 화면 전체 높이를 사용하는 4장짜리 Swiper 캐러셀과 개별 슬라이드입니다.
- **`components/menu/`** — 메뉴 목록에서 반복해서 사용하는 메뉴 카드입니다. 메뉴 섹션은 Swiper 캐러셀로 카드를 보여줍니다.
- **`components/ui/`** — 여러 영역에서 재사용하는 로고, 버튼, 작은 라벨 컴포넌트입니다. 버튼에는 hover/tap 애니메이션을 적용합니다.
- **`data/siteContent.js`** — 메뉴, 창업 지원 내용, 오픈 절차 데이터를 보관합니다. 내용 변경 시 해당 배열을 수정합니다.

### `public/` — 그대로 제공되는 정적 파일

- **`favicon.svg`**, **`icons.svg`** — HTML이나 화면에서 경로로 직접 참조하는 아이콘 파일입니다. `src/assets/`와 달리 빌드 과정에서 파일 이름이 바뀌지 않고 공개 경로에 그대로 제공됩니다.

### 자동 생성 폴더

- **`node_modules/`** — `npm install`로 내려받은 라이브러리가 저장됩니다. 직접 수정하지 말고, 다른 컴퓨터로 프로젝트를 옮길 때도 보통 복사하지 않습니다. 그곳에서 `npm install`로 다시 설치할 수 있습니다.
- **`dist/`** — `npm run build` 결과물이 저장됩니다. 개발 코드를 수정하는 곳이 아니며, 다시 빌드하면 새로 생성됩니다.

## 자주 쓰는 명령

프로젝트 폴더에서 터미널을 열고 실행합니다.

```bash
npm run dev
```

개발 서버를 실행합니다. 터미널에 표시되는 로컬 주소를 브라우저에서 열면 작업 중인 화면을 확인할 수 있습니다.

```bash
npm run build
```

배포용 파일을 `dist/`에 만듭니다.

```bash
npm run lint
```

코드에서 설정된 규칙 위반이 있는지 검사합니다.

## 화면 수정 흐름

1. `src/components/sections/`에서 수정할 화면 영역의 컴포넌트를 찾습니다.
2. 메뉴나 창업 안내 문구는 `src/data/siteContent.js`에서 수정합니다.
3. `src/App.css`에서 화면 스타일을 조정합니다. 전체 기본 스타일은 `src/index.css`에 있습니다.
4. `npm run dev`를 실행한 브라우저에서 결과를 확인합니다. 저장하면 Vite가 변경 사항을 빠르게 반영합니다.
