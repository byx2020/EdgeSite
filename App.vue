<script lang="ts" setup>
import { useHead } from '@unhead/vue'
import { withBase } from 'valaxy'

// Valaxy 通过 siteConfig.favicon 输出主图标（SVG）；这里补充 ICO 回退、iOS 桌面图标与 Web Manifest
useHead({
  link: [
    {
      rel: 'icon',
      href: withBase('/favicon/favicon.ico'),
      sizes: 'any',
    },
    {
      rel: 'apple-touch-icon',
      href: withBase('/favicon/apple-touch-icon.png'),
      sizes: '180x180',
    },
    {
      rel: 'manifest',
      href: withBase('/favicon/site.webmanifest'),
    },
  ],
})
</script>

<template>
  <slot />
</template>
