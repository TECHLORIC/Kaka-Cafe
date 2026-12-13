import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild
    ? undefined
    : {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                {
                  name: 'react-vendor',
                  test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
                },
                {
                  name: 'motion-vendor',
                  test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/,
                },
                {
                  name: 'icons-vendor',
                  test: /node_modules[\\/]lucide-react[\\/]/,
                },
              ],
            },
          },
        },
      },
}));
