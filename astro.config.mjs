// @ts-check
import { defineConfig } from 'astro/config';

// 정적 사이트. Cloudflare Pages가 `pnpm build` 결과(dist)를 올린다.
export default defineConfig({
  site: 'https://earlgreypie.pages.dev',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
