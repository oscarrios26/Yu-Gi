import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
    server: {
        open: true,
    },
    base: './',
    build: {
        outDir: 'site-output',
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                collection: resolve(__dirname, 'collection/index.html'),
                game: resolve(__dirname, 'game/index.html'),
            },
        },
    },
})
