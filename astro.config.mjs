// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import rehypeBinoteGuide from './src/lib/rehype-binote-guide.mjs';

// 정적 사이트. Cloudflare Pages가 `pnpm build` 결과(dist)를 올린다.
export default defineConfig({
  site: 'https://earlgreypie.pages.dev',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  markdown: {
    // 가이드북 md를 GitHub와 같게 읽는다(제목 이름표 = GitHub 방식, 따옴표 바꾸기 없음).
    // 그 위에 상자 · 단계 목록 · 접히는 표 (src/lib/rehype-binote-guide.mjs)
    processor: unified({ rehypePlugins: [rehypeBinoteGuide], smartypants: false }),
  },
  vite: {
    build: {
      // 글꼴 조각은 CSS 안에 base64로 넣지 않는다(일본어·중국어 CSS가 무거워져 첫 화면이 늦어진다).
      assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined),
    },
  },
});
