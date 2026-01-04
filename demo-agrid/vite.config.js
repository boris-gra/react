// https://vite.dev/config/

import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';

export default defineConfig({
    // plugins: [react()],
    build: {
        outDir: 'dist',
        target: 'esnext',
    },
    preview: {
        port: 3000,
        strictPort: true,
        host: '0.0.0.0',
        allowedHosts: true,
    },
    server: {
        port: 3000,
        strictPort: true,
        host: true,
        origin: "http://0.0.0.0:3000",
        allowedHosts: true
    },
    base: "./",
});