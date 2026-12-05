// @ts-check
import { defineConfig } from 'astro/config';

// 정적 사이트. Cloudflare Pages가 `pnpm build` 결과(dist)를 올린다.
export default defineConfig({
  site: 'https://earlgreypie.pages.dev',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      // 글꼴 조각은 CSS 안에 base64로 넣지 않는다(일본어·중국어 CSS가 무거워져 첫 화면이 늦어진다).
      assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined),
    },
  },
});
