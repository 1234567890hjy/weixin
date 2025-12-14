import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{html,js,css,ico,png,svg}']
      },
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: '文件管理App',
        short_name: '文件管理',
        description: '一个功能强大的文件管理应用程序',
        theme_color: '#2196F3',
        icons: [
          {
            src: 'public/ScreenShot_2025-12-14_122514_840.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'public/ScreenShot_2025-12-14_122514_840.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
