import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from '@vant/auto-import-resolver'
import { VitePWA } from 'vite-plugin-pwa'
import { fileURLToPath } from 'node:url'

// Vite配置
export default defineConfig({
  plugins: [
    vue(),
    // Vant组件自动导入
    Components({
      resolvers: [VantResolver()]
    })
  ],
  base:'/xinwanxiaotong/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173
  },
  // 生产打包配置
  build: {
    // 输出目录
    outDir: 'dist',
    // 小于此阈值的资源内联为base64
    assetsInlineLimit: 4096,
    // 代码分割策略
    rollupOptions: {
      output: {
        // 入口文件命名
        entryFileNames: 'assets/[name]-[hash].js',
        // 代码分割后的文件命名
        chunkFileNames: 'assets/[name]-[hash].js',
        // 静态资源命名
        assetFileNames: 'assets/[name]-[hash].[ext]',
        // 手动分割第三方库
        manualChunks: {
          'vue-vendor': ['vue', 'vue-router', 'pinia'],
          'vant-vendor': ['vant']
        }
      }
    }
  }
})
