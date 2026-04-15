import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
// https://vite.dev
export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            // Maps '@assets' directly to your physical development folder
            '@assets': path.resolve(__dirname, './src/assets'),
        },
    },
});
