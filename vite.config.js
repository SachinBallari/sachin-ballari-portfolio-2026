import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  css: { preprocessorOptions: { scss: { api: 'modern-compiler', quietDeps: true, loadPaths: ['node_modules'] } } },
  ssr: { noExternal: true },
  build: isSsrBuild ? { copyPublicDir: false } : {},
}));
