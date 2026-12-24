<script lang="ts" setup>
import { useSiteConfig } from 'valaxy'
import { usePageTitle } from 'valaxy-theme-pure/client'
import { ref } from 'vue'

usePageTitle('友链')

const siteConfig = useSiteConfig()

const friends = [
  { name: '云游君的小站', intro: '希望能成为一个有趣的人', link: 'https://yunyoujun.cn/', avatar: 'https://www.yunyoujun.cn/images/avatar.jpg' },
  { name: 'CWorld Site', intro: '求知若愚，虚怀若谷', link: 'https://cworld0.com/', avatar: 'https://gravatar.loli.net/avatar/1ffe42aa45a6b1444a786b1f32dfa8aa?s=200' },
]
const specialLinks = [
  { name: '虫洞', intro: '随机前往十年之约的成员博客', link: 'https://www.foreverblog.cn/go.html', avatar: '/images/wormhole.png' },
  { name: '开往', intro: '随机前往开往的成员博客', link: 'https://www.travellings.cn/go.html', avatar: '/images/travelling.png' },
]
const logbook = [
  { date: '2025-03-16', content: '有漏水吗？' },
  { date: '2025-03-16', content: '漏了什么？' },
  { date: '2025-03-16', content: '我这里全是水，真的，全是水！' },
  { date: '2025-03-16', content: '肯定是水的问题。' },
  { date: '2025-03-16', content: '把这句加到智慧语录里吧。' },
]
const applyTip = [
  { name: '名称', val: '边缘星云' },
  { name: '简介', val: '边缘星2020的个人网站，记录个人文章、作品整理与项目分享等内容' },
  { name: '链接', val: 'https://www.byx2020.com/' },
  { name: '头像', val: 'https://www.byx2020.com/favicon/favicon.ico' },
]

const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined

async function copyValue(val: string) {
  try {
    await navigator.clipboard.writeText(val)
    toast.value = `已复制 "${val}" 到剪贴板！`
  }
  catch {
    toast.value = '复制失败，请手动复制'
  }
  if (toastTimer)
    clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 2000)
}

const headings = [
  { id: 'common-links', text: '友情链接' },
  { id: 'special-links', text: '特殊链接' },
  { id: 'apply-links', text: '申请友链' },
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

    <div class="doc-layout">
      <div class="doc-main">
        <article class="doc-content markdown-body">
          <h1 class="pure-page-title">
            友链
          </h1>
          <PurePageInfo class="doc-page-info" />
          <p class="pure-muted">
            怎么可能有顺序呢，当然是随机的~
          </p>

          <h2 id="common-links">
            友情链接
          </h2>
          <div class="friend-grid">
            <a
              v-for="friend in friends"
              :key="friend.link"
              class="friend-card"
              :href="friend.link"
              target="_blank"
              rel="noopener"
            >
              <img class="friend-avatar" :src="friend.avatar" :alt="friend.name" width="56" height="56" loading="lazy">
              <span class="friend-info">
                <span class="friend-name">{{ friend.name }}</span>
                <span class="friend-intro">{{ friend.intro }}</span>
              </span>
            </a>
          </div>

          <details class="doc-details">
            <summary>失效链接</summary>
            <p class="pure-muted">
              暂无内容。
            </p>
          </details>

          <details class="doc-details">
            <summary>友链历史簿</summary>
            <ul class="timeline">
              <li v-for="item in logbook" :key="item.content" class="timeline-item">
                <span class="timeline-date">{{ item.date }}</span>
                <span class="timeline-content">{{ item.content }}</span>
              </li>
            </ul>
          </details>

          <h2 id="special-links">
            特殊链接
          </h2>
          <div class="friend-grid">
            <a
              v-for="link in specialLinks"
              :key="link.link"
              class="friend-card"
              :href="link.link"
              target="_blank"
              rel="noopener"
            >
              <img class="friend-avatar" :src="link.avatar" :alt="link.name" width="56" height="56" loading="lazy">
              <span class="friend-info">
                <span class="friend-name">{{ link.name }}</span>
                <span class="friend-intro">{{ link.intro }}</span>
              </span>
            </a>
          </div>

          <h2 id="apply-links">
            申请友链
          </h2>
          <p>本站信息（点击复制）：</p>
          <blockquote class="apply-tip">
            <template v-for="item in applyTip" :key="item.name">
              <span class="apply-tip-name">{{ item.name }}：</span>
              <samp class="apply-tip-value" role="button" tabindex="0" @click="copyValue(item.val)" @keydown.enter="copyValue(item.val)">{{ item.val }}</samp>
            </template>
          </blockquote>
          <p>
            可通过下方留言或 <a href="https://github.com/byx2020/EdgeSite/blob/valaxy/pages/links.vue" target="_blank" rel="noopener">提交 PR</a> 申请友链。申请说明：<br>
          </p>
          <ul>
            <li>在你的网站上推荐了本站链接</li>
            <li>站点可访问且拥有正式域名</li>
            <li>至少五篇原创文章且最近一年更新过</li>
            <li>内容不违反国家法律</li>
          </ul>
        </article>

        <section v-if="siteConfig.comment.enable" class="doc-comments" aria-label="评论区">
          <PureComment />
        </section>
      </div>

      <aside class="doc-aside" aria-label="页面目录">
        <div class="doc-aside-sticky">
          <div class="doc-toc-title">
            目录
          </div>
          <ul class="doc-toc-list">
            <li v-for="item in headings" :key="item.id">
              <a :href="`#${item.id}`">{{ item.text }}</a>
            </li>
          </ul>
        </div>
      </aside>
    </div>

    <PureTOCDrawer :enabled="headings.length > 0">
      <template #default="{ close }">
        <ul class="doc-toc-list">
          <li v-for="item in headings" :key="item.id">
            <a :href="`#${item.id}`" @click="close">{{ item.text }}</a>
          </li>
        </ul>
      </template>
    </PureTOCDrawer>

    <Transition name="pure-toast">
      <div v-if="toast" class="pure-toast" role="status" aria-live="polite">
        {{ toast }}
      </div>
    </Transition>
  </main>
</template>

<style scoped>
.doc-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem;
  margin-top: 1.5rem;
}

.doc-main {
  min-width: 0;
}

.doc-content {
  min-width: 0;
}

.doc-content h1.pure-page-title {
  margin-top: 0;
  margin-bottom: 0;
}

.doc-content :deep(.doc-page-info) {
  margin-top: 0;
}

.doc-content :deep(.doc-page-info) + p {
  margin-top: 3.25rem;
}

.doc-aside {
  display: none;
}

.doc-aside-sticky {
  position: sticky;
  top: 6rem;
}

.doc-toc-title {
  margin-bottom: 0.75rem;
  color: hsl(var(--pure-foreground));
  font-size: 0.875rem;
  font-weight: 500;
}

.doc-toc-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0;
  padding: 0 0 0 0.75rem;
  border-left: 1px solid hsl(var(--pure-border));
  list-style: none;
}

.doc-toc-list a {
  display: block;
  padding: 0.125rem 0.5rem;
  border-radius: 0.5rem;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  text-decoration: none;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.doc-toc-list a:hover {
  color: hsl(var(--pure-primary));
  background-color: hsl(var(--pure-primary) / 0.1);
}

.friend-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.875rem;
  margin: 1rem 0;
}

.friend-card {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.75rem;
  height: 100%;
  padding: 0.625rem 1rem;
  overflow: hidden;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 1rem;
  background-color: hsl(var(--pure-background));
  color: hsl(var(--pure-foreground));
  text-align: start;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.friend-card:hover {
  background-color: hsl(var(--pure-muted));
}

.friend-avatar {
  flex: none;
  width: 3.5rem;
  height: 3.5rem;
  min-width: 3.5rem;
  margin: 0;
  border-radius: 9999px;
  box-shadow: none;
  object-fit: cover;
  background-color: hsl(var(--pure-card));
}

.friend-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
  text-align: start;
}

.friend-name {
  overflow: hidden;
  color: hsl(var(--pure-foreground));
  font-size: 0.875rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.friend-intro {
  overflow: hidden;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.doc-details {
  margin: 0.75rem 0;
  padding: 0.625rem 0.875rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.75rem;
  background-color: hsl(var(--pure-card));
}

.doc-details summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: hsl(var(--pure-foreground));
  font-weight: 500;
  list-style: none;
  cursor: pointer;
}

.doc-details summary::-webkit-details-marker {
  display: none;
}

.doc-details summary::after {
  margin-inline-start: auto;
  color: hsl(var(--pure-muted-foreground));
  content: "→";
  transition: transform 0.2s ease;
}

.doc-details[open] summary::after {
  transform: rotate(90deg);
}

.apply-tip {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.25rem 0.5rem;
  margin: 1rem 0;
  padding-inline-start: 1rem;
  border-inline-start: 4px solid hsl(var(--pure-border));
  overflow-wrap: anywhere;
}

.apply-tip-name {
  text-align: end;
}

.apply-tip-value {
  cursor: pointer;
  font-family: var(--va-font-family-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 0.875rem;
}

.apply-tip-value:hover {
  color: hsl(var(--pure-primary));
}

.timeline {
  position: relative;
  margin: 0.75rem 0 0;
  padding: 0 0 0 0.75rem;
  border-left: 2px solid hsl(var(--pure-border));
  list-style: none;
}

.timeline-item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-bottom: 0.75rem;
}

.timeline-item::before {
  position: absolute;
  top: 0.45rem;
  left: -1.1rem;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
  background-color: hsl(var(--pure-primary));
  content: '';
}

.timeline-date {
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
}

.timeline-content {
  color: hsl(var(--pure-foreground));
  font-size: 0.875rem;
  line-height: 1.6;
}

.doc-comments {
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid hsl(var(--pure-border));
}

.pure-toast {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  z-index: 100;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  background-color: hsl(var(--pure-foreground));
  color: hsl(var(--pure-background));
  font-size: 0.875rem;
  box-shadow: 0 8px 20px rgb(0 0 0 / 0.15);
  transform: translateX(-50%);
}

.pure-toast-enter-active,
.pure-toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.pure-toast-enter-from,
.pure-toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 0.5rem);
}

@media (min-width: 640px) {
  .doc-content h1.pure-page-title {
    margin-bottom: 0.5rem;
  }

  .friend-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
}

@media (min-width: 768px) {
  .doc-layout {
    grid-template-columns: minmax(0, 1fr) 15rem;
    gap: 2.5rem;
  }

  .doc-aside {
    display: block;
  }
}
</style>
