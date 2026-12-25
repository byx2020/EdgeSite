import { defineConfig } from 'vite'

/**
 * Vite 配置（可选）。
 * Pure 主题默认注入 SSG 分页路由 `/posts/<page>` 与编码后的标签路由 `/tags/<tag>`；
 * 在此声明的 `ssgOptions.includedRoutes` 会覆盖主题默认值（追加路由优先用 `theme.config.ts` 的 `ssg.extraRoutes`）。
 * 仅需额外 Vite 插件或自定义构建行为时在此配置，详见 https://docs.byx2020.com/pure/guide/configuration
 */
export default defineConfig({})
