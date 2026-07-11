# kms2949 Developer Portfolio

GitHub Pages 루트 사이트 `https://kms2949.github.io/`에 배포하기 위한 정적 개발자 포트폴리오입니다.

## 파일 구성

- `index.html`: 페이지 구조, SEO 메타 태그, 주요 섹션
- `data.js`: 이름, 소개, 프로젝트, 기술 스택, 연락처 데이터
- `styles.css`: 반응형 레이아웃, 라이트/다크 테마
- `script.js`: 데이터 렌더링, 프로젝트 필터, 모바일 메뉴, 테마 전환
- `robots.txt`: 검색 엔진 크롤링 규칙
- `sitemap.xml`: 사이트맵

## 내용 수정

대부분의 프로필 내용은 `data.js`에서 수정하면 됩니다.

- `name`, `headline`, `intro`: 첫 화면 문구
- `email`: 이메일을 넣으면 연락 버튼이 `mailto:` 링크로 바뀝니다.
- `projects`: 프로젝트 카드 목록
- `skills`: 기술 스택 목록

## 로컬 확인

브라우저에서 `index.html`을 열면 바로 확인할 수 있습니다. 별도 빌드 과정은 없습니다.

## GitHub Pages 배포

사용자 페이지로 배포하려면 저장소 이름을 `kms2949.github.io`로 만드는 방식이 가장 간단합니다.

```bash
git init
git add .
git commit -m "Create portfolio site"
git branch -M main
git remote add origin https://github.com/kms2949/kms2949.github.io.git
git push -u origin main
```

배포 후 접속 URL은 `https://kms2949.github.io/`입니다.
