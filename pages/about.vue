<script lang="ts" setup>
import { useSiteConfig } from 'valaxy'
import { usePageTitle } from 'valaxy-theme-pure/client'

usePageTitle('关于')

const siteConfig = useSiteConfig()

const fragments = [
  {
    title: '为什么做这些没有收益的东西',
    content: '其实这些年在线上和线下都有人对我说过，你做的这些东西是挺有意思的，但如果能往赚钱的方向发展一下就更好了，<br>这话确实没什么问题，不过我想了一下还是拒绝了，主要我做的这些东西，其实只是一种纯靠兴趣的休闲娱乐，<br>平时自己玩玩还好，但如果收了钱性质就变了，娱乐和赚钱，两者需要付出的精力完全是天差地别的，<br>虽然钱这东西谁都缺，我也不例外，但也还没到需要我把自己为数不多的兴趣爱好也给变成工作的程度，<br>说到底还是我这人其实比较懒散又有责任感，别说是主动去赚钱了，就连之前有人想打赏我的作品，我都感觉有压力给拒绝了，<br>所以就还是继续保持现状吧，感谢所有想要支持和帮助我的人。',
  },
  {
    title: '你ID里面的“2020”有什么特殊含义',
    content: '这个也是不少人问过我的问题，<br>原因很简单，加个数字只是为了让我的ID全网唯一，尽量减少出现因昵称被占用导致无法注册其他平台账号的情况(比如B站微信之类的)，<br>至于为什么是“2020”而不是其他数字，这个问题，我感觉如果我用其他数字的话，你也会问为什么要用其他数字……<br>非要说的话，就是单纯是因为现在这个网络ID是在2020年才正式开始使用的，而输入起来比较顺手，没什么特别原因。',
  },
  {
    title: '你头像的来历是什么',
    content: '这个问的人不多，但我自己想讲一下，<br>我目前这个勋章头像，是我在2018年左右从<a href="https://www.qidian.com/book/3406500/" target="_blank" rel="noopener">《走进修仙》</a>的书友群里面偷的，<br>到现在估计发这图的群友都未必还存着这图了，因为我在网上以图搜图过，这图能找得到的所有来源都是我自己，<br>至于图片的内容，应该是<a href="https://www.qidian.com/book/1262627/" target="_blank" rel="noopener">《临高启明》</a>里面<a href="https://lgqm.huijiwiki.com/wiki/%E6%98%9F%E6%8B%B3%E5%BE%BD" target="_blank" rel="noopener">星拳徽</a>的一个变种，<br>不过我其实没看过《临高启明》，只是单纯觉得这个徽章很漂亮，所以就拿来当头像用了快十年了，直到现在。',
  },
  {
    title: '你是程序猿吗',
    content: '不是程序猿，没有系统性学过编程，<br>我编程都是基于谷歌的(现在应该是AI了)，需要用到什么方面的代码，才会临时去查资料学一下，<br>此处特别感谢一下前辈大佬们编写分享的技术教程和工具，让我这种水平的人也能搭建出自己的网站、机器人之类的东西，<br>因此即便我个人能力有限，但也会尽量多写这方面的文章，不负曾经得到过的帮助，让早期互联网田园时代的余晖延续下去。',
  },
]

const platformGroups = [
  {
    title: '社交网络',
    tools: [
      { name: '百度贴吧', description: '帖子数：50', href: 'https://tieba.baidu.com/home/main?id=tb.1.a19822cf.Zehl_-_tqj0LI8cqoJoGuw', icon: '/icons/platform/百度贴吧.svg' },
      { name: '小红书', description: '笔记数：37', href: 'https://www.xiaohongshu.com/user/profile/65e42e85000000000500d20f', icon: '/icons/platform/小红书.svg' },
      { name: 'NGA(漩涡书院)', description: '帖子数：33', href: 'https://bbs.nga.cn/read.php?tid=38216124', icon: '/icons/platform/nga.svg' },
      { name: '酷安', description: '动态数：12', href: 'https://www.coolapk.com/feed/62758373', icon: '/icons/platform/酷安.svg' },
      { name: 'Lofter(乐乎)', description: '文章数：3', href: 'https://byx2020.lofter.com/', icon: '/icons/platform/lofter.svg' },
      { name: '红警DIY论坛', description: '主题数：3', href: 'https://bbs.ra2diy.com/forum.php?mod=viewthread&tid=21688', icon: '/icons/platform/ra2diy.svg' },
    ],
  },
  {
    title: '影音娱乐',
    tools: [
      { name: '起点读书', description: '章评数：135', href: 'https://my.qidian.com/user/191356014', icon: '/icons/platform/起点读书.svg' },
      { name: '网易云音乐', description: '歌单数：11', href: 'https://music.163.com/#/playlist?id=619361927', icon: '/icons/platform/网易云音乐.svg' },
      { name: '哔哩哔哩', description: '视频数：3', href: 'https://space.bilibili.com/143571804', icon: '/icons/platform/哔哩哔哩.svg' },
      { name: 'Steam', description: '游戏数：47', href: 'https://steamcommunity.com/id/byx2020/', icon: '/icons/platform/steam.svg' },
      { name: '红警战网(地图作者)', description: '地图数：23', href: 'https://bbs.ra2ol.com/mapcenter/author.php?aid=68', icon: '/icons/platform/ra2.svg' },
      { name: 'QQ机器人(EdgeCloud)', description: '功能数：69', href: 'https://docs.byx2020.com/', icon: '/icons/platform/机器人.svg' },
    ],
  },
]

const timeline = [
  { date: '2020-05-02', html: '网站诞生，基于 <a href="https://hexo.io/" target="_blank" rel="noopener">Hexo</a> 框架的 <a href="https://github.com/YunYouJun/hexo-theme-yun" target="_blank" rel="noopener">Yun</a> 主题构建' },
  { date: '2020-11-12', html: '更换网站域名为 <a href="https://www.byx2020.com" target="_blank" rel="noopener">byx2020.com</a>' },
  { date: '2025-10-02', html: '网站改版，基于 <a href="https://astro.build/" target="_blank" rel="noopener">Astro</a> 框架的 <a href="https://github.com/cworld1/astro-theme-pure" target="_blank" rel="noopener">Pure</a> 主题完全重构' },
  { date: '2026-12-22', html: '网站框架更换，迁移 <a href="https://docs.byx2020.com/pure/" target="_blank" rel="noopener">Pure</a> 主题到 <a href="https://valaxy.site/" target="_blank" rel="noopener">Valaxy</a> 框架' },
]

const headings = [
  { id: 'hobbies', text: '兴趣爱好' },
  { id: 'gossips', text: '碎片信息' },
  { id: 'social-networks', text: '其他平台' },
  { id: 'about-blog', text: '关于本站' },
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
            关于
          </h1>
          <PurePageInfo class="doc-page-info" />
          <p class="pure-muted">
            技术宅 / 创作者 <del>/ 群史官</del>
          </p>
          <p class="pure-muted">
            一个兴趣使然的多领域业余创作者，致力于在互联网上留下更多有用的东西。<br>
            本网站主要用于整理汇总我在网上各平台公开发布的文章和作品，目前仍在升级改造中，欢迎评论留言。
          </p>

          <h2 id="hobbies">
            兴趣爱好
          </h2>
          <ul class="hobby-list">
            <li>
              文字方面<br>
              对文字的喜爱远大于视频图片，实体书和网络小说(<a href="https://h5.if.qidian.com/h5/share/bookListShare?bookListId=269173" target="_blank" rel="noopener">《边缘之书》</a>)都看得很多，同时也比较喜欢写长文，目前已在不同平台发布了数十篇千字以上的文章。
            </li>
            <li>
              音乐方面<br>
              只听纯音乐(<a href="https://music.163.com/#/playlist?id=619361927" target="_blank" rel="noopener">《边缘之声》</a>)。
            </li>
            <li>
              游戏方面<br>
              喜欢<a href="https://baike.baidu.com/item/%E5%8D%B3%E6%97%B6%E6%88%98%E7%95%A5%E6%B8%B8%E6%88%8F" target="_blank" rel="noopener">即时战略型(RTS)</a>游戏，曾经是铁锈战争的<a href="https://tieba.baidu.com/p/5965978202" target="_blank" rel="noopener">资深玩家</a>、<a href="https://tieba.baidu.com/p/5938086361" target="_blank" rel="noopener">手游汉化者</a>和<a href="https://tieba.baidu.com/p/6005547110" target="_blank" rel="noopener">地图作者</a>，后面又成为了红色警戒2的<a href="http://bbs.ra2ol.com/mapcenter/author.php?aid=68" target="_blank" rel="noopener">地图作者</a>，只是目前很少玩游戏了。
            </li>
            <li>
              其他方面<br>
              曾经搭建过几个月的游戏服务器和个人网盘，也做过一段时间的<a href="https://tieba.baidu.com/p/6470577673" target="_blank" rel="noopener">重庆疫情分布图</a>、<a href="https://tieba.baidu.com/p/6281260582" target="_blank" rel="noopener">上帝流作品资源整理</a>和<a href="https://tieba.baidu.com/p/6281267640" target="_blank" rel="noopener">神探狄仁杰资源整理</a>，但都因为各方面的原因而中断，目前大概只剩<a href="https://docs.byx2020.com/" target="_blank" rel="noopener">QQ机器人</a>还在持续维护和更新。
            </li>
            <li>
              信息搬运<br>
              <details class="doc-details">
                <summary>“喜欢往群聊里转发一些自己觉得比较有趣的信息”</summary>
                <div class="doc-details-img">
                  <img src="/images/嘉然支持搬史.webp" alt="嘉然支持搬史" loading="lazy">
                </div>
              </details>
            </li>
          </ul>

          <h2 id="gossips">
            碎片信息
          </h2>
          <details v-for="item in fragments" :key="item.title" class="doc-details">
            <summary>{{ item.title }}</summary>
            <p v-html="item.content" />
          </details>

          <h2 id="social-networks">
            其他平台
          </h2>
          <p>
            下面为我(曾经)比较常去的一些社区论坛和平台，也欢迎在这些地方浏览我的文章和作品。
          </p>

          <section v-for="group in platformGroups" :key="group.title" class="platform-group">
            <h3 class="platform-group-title">
              {{ group.title }}
            </h3>
            <div class="platform-grid">
              <a
                v-for="tool in group.tools"
                :key="tool.name"
                class="platform-card"
                :href="tool.href"
                target="_blank"
                rel="noopener"
              >
                <img class="platform-icon" :src="tool.icon" :alt="tool.name" width="40" height="40" loading="lazy">
                <span class="platform-info">
                  <span class="platform-name">{{ tool.name }}</span>
                  <span class="platform-desc">{{ tool.description }}</span>
                </span>
              </a>
            </div>
          </section>

          <h2 id="about-blog">
            关于本站
          </h2>
          <p>网站历史：</p>
          <ul class="timeline">
            <li v-for="item in timeline" :key="item.date" class="timeline-item">
              <span class="timeline-date">{{ item.date }}</span>
              <span class="timeline-content" v-html="item.html" />
            </li>
          </ul>
          <p>本网站当前使用了以下项目/服务商的资源与技术支持：</p>
          <ul>
            <li>域名服务：<a href="https://www.cloudflare.com/" target="_blank" rel="noopener">CloudFlare</a> + <a href="https://www.spaceship.com/zh/" target="_blank" rel="noopener">SpaceShip</a></li>
            <li>框架主题：<a href="https://valaxy.site/" target="_blank" rel="noopener">Valaxy</a> + <a href="https://docs.byx2020.com/pure/" target="_blank" rel="noopener">Pure</a></li>
            <li>网站托管：<a href="https://workers.cloudflare.com/" target="_blank" rel="noopener">CloudFlare</a> + <a href="https://vercel.com/" target="_blank" rel="noopener">Vercel</a></li>
            <li>评论系统：<a href="https://waline.js.org" target="_blank" rel="noopener">Waline</a> + <a href="https://neon.com/" target="_blank" rel="noopener">NEON</a></li>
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

.hobby-list :deep(li),
.doc-content > ul:not(.timeline) li {
  margin-bottom: 0.75rem;
  line-height: 1.8;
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

.doc-details p {
  margin: 0.5rem 0 0;
  line-height: 1.8;
}

.doc-details-img {
  margin-top: 0.5rem;
}

.doc-details-img img {
  max-width: 100%;
  height: auto;
  margin: 0.5rem 0 0;
  box-shadow: none;
  border-radius: 0.5rem;
}

.platform-group {
  margin: 1rem 0 1.25rem;
  padding: 0.75rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.75rem;
}

.platform-group-title {
  margin: 0 0 0.75rem;
  padding-inline: 0.5rem;
  color: hsl(var(--pure-foreground));
  font-size: 1.125rem;
  font-weight: 500;
}

.platform-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.5rem;
}

.platform-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.25rem 0.375rem;
  border: 1px solid transparent;
  border-radius: 0.5rem;
  color: hsl(var(--pure-foreground));
  text-decoration: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.platform-card:hover {
  border-color: hsl(var(--pure-border));
  background-color: hsl(var(--pure-muted));
}

.platform-icon {
  display: block;
  width: 2.5rem;
  height: 2.5rem;
  margin: 0;
  padding: 0.5rem;
  border-radius: 0.5rem;
  background-color: hsl(var(--pure-card));
  box-shadow: none;
  object-fit: contain;
}

.platform-info {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  font-size: 0.875rem;
  line-height: 1.35;
}

.platform-name {
  color: hsl(var(--pure-foreground));
}

.platform-desc {
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
}

.timeline {
  position: relative;
  margin: 0.75rem 0 1.25rem;
  padding: 0 0 0 1rem;
  border-left: 2px solid hsl(var(--pure-border));
  list-style: none;
}

.timeline-item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-bottom: 1rem;
}

.timeline-item::before {
  position: absolute;
  top: 0.45rem;
  left: -1.35rem;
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

@media (min-width: 640px) {
  .doc-content h1.pure-page-title {
    margin-bottom: 0.5rem;
  }

  .platform-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
