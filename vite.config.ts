import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        // 기본 포트가 다른 서비스(백엔드)와 겹치지 않도록 Vite 기본값(5173) 사용
        port: 5173,
        host: '0.0.0.0',
        // Cloudflare quick tunnels use 임의 서브도메인 → 허용 호스트 화이트리스트 해제
        allowedHosts: true,
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
