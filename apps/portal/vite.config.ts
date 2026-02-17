import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    base: '/',
    resolve: {
        alias: {
            "@repo/ui": "/packages/ui/src",
            "@repo/utils": "/packages/utils/src",
            "@repo/config": "/packages/config"
        }
    },
    server: {
        port: 5000,
        strictPort: true,
    }
})
