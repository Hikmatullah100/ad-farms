import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-static-site-files',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          const staticAssets = path.resolve(__dirname, 'assets');
          const distAssets = path.resolve(distDir, 'assets');
          if (fs.existsSync(staticAssets)) {
            fs.cpSync(staticAssets, distAssets, { recursive: true, force: true });
          }
          const scriptSrc = path.resolve(__dirname, 'script.js');
          if (fs.existsSync(scriptSrc)) {
            fs.copyFileSync(scriptSrc, path.resolve(distDir, 'script.js'));
          }
          const styleSrc = path.resolve(__dirname, 'style.css');
          if (fs.existsSync(styleSrc)) {
            fs.copyFileSync(styleSrc, path.resolve(distDir, 'style.css'));
          }
        }
      }
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {}
    }
  };
});
