<script lang="ts" setup>
import { usePageTitle } from 'valaxy-theme-pure/client'

usePageTitle('Site Policy')

const terms = [
  { title: '隐私政策', link: '/terms/privacy-policy' },
  { title: '服务条款', link: '/terms/terms-and-conditions' },
  { title: '版权声明', link: '/terms/copyright' },
  { title: '免责声明', link: '/terms/disclaimer' },
]
</script>

<template>
  <main class="pure-view">
    <div class="pure-back-row">
      <RouterLink class="pure-back-btn" to="/">
        <span class="i-ri-arrow-left-line" aria-hidden="true" />
        返回
      </RouterLink>
    </div>

    <h1 class="pure-page-title">
      Site Policy
    </h1>

    <div class="markdown-body">
      <h2>条款内容</h2>
      <div class="terms-grid">
        <RouterLink v-for="item in terms" :key="item.link" class="terms-card" :to="item.link">
          <span class="i-ri-file-text-line" aria-hidden="true" />
          <span>{{ item.title }}</span>
        </RouterLink>
      </div>
    </div>
  </main>
</template>

<style scoped>
.terms-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
  margin-top: 1rem;
}

.terms-card {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.875rem 1rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.75rem;
  background-color: hsl(var(--pure-card));
  color: hsl(var(--pure-foreground));
  text-decoration: none;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.terms-card:hover {
  border-color: hsl(var(--pure-primary));
  color: hsl(var(--pure-primary));
  background-color: hsl(var(--pure-muted));
}

@media (min-width: 640px) {
  .terms-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
