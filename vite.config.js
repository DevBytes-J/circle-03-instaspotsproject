import { defineConfig } from 'vite'
import { resolve } from 'path'
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      }
    }
  },
  publicDir: 'public',
  assetsInclude: ['**/*.png', '**/*.jpg', '**/*.svg', '**/*.gif']
});
