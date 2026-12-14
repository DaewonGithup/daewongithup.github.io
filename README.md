# daewongithup.github.io

DaewonGithup의 프로젝트 소개와 사용법 사이트입니다: https://daewongithup.github.io

## 개발

```
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/
```

`main`에 푸시하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해서 GitHub Pages에 올립니다.

## 프로젝트 추가

1. `src/data/site.js`의 `software` 또는 `hardware`에 한 줄을 더합니다.
2. `src/pages/<slug>/index.md`(소개)와 `guide.md`(사용법)를 기존 파일을 복사해서 씁니다.
3. 이미지는 WebP로 `public/images/<slug>/`에 둡니다.
