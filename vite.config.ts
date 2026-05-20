import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
    plugins: [vue()],
    // 库模式打包配置（核心）
    build: {
        lib: {
            entry: resolve(__dirname, 'src/index.ts'), // 入口文件
            name: 'MyVue3UI', // 组件库全局名称
            fileName: (format) => `my-vue3-ui.${format}.js`
        },
        rollupOptions: {
            // 外部化依赖，不打包进组件库
            external: ['vue'],
            output: {
                globals: {
                    vue: 'Vue'
                }
            }
        }
    }
})