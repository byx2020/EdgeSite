import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  lang: 'zh-CN',
  languages: ['zh-CN'],
  title: '边缘星云',
  url: 'https://www.byx2020.com/',
  description: '边缘星2020的个人网站，记录个人文章、作品整理与项目分享等内容',
  seo: {
    ogImage: '/images/social-card.png',
  },
  timezone: 'Asia/Shanghai',
  frontmatter: {
    // 文章超过该时长未更新时显示过期提示（毫秒）；单篇可在 frontmatter 用 time_warning 覆盖，false 关闭
    time_warning: 180 * 24 * 60 * 60 * 1000,
  },
  author: {
    name: '边缘星2020',
    email: 'byx2020@outlook.es',
    link: 'https://github.com/byx2020',
    avatar: '/images/avatar.webp',
    status: {
      emoji: '🌌',
      message: '众星罗列夜明深，岩点孤灯月未沉',
    },
  },
  favicon: '/favicon/icon-small.svg',
  feed: {
    favicon: '/favicon/apple-touch-icon.png',
  },
  social: [
    {
      name: '邮箱',
      link: 'mailto:byx2020@outlook.es',
      icon: 'i-ri-mail-line',
      color: '#0078D4',
    },
    {
      name: '百度贴吧',
      link: 'https://tieba.baidu.com/home/main?id=tb.1.a19822cf.Zehl_-_tqj0LI8cqoJoGuw',
      icon: 'i-ri-baidu-fill',
      color: '#306EFF',
    },
    {
      name: '小红书',
      link: 'https://www.xiaohongshu.com/user/profile/65e42e85000000000500d20f',
      icon: 'i-simple-icons-xiaohongshu',
      color: '#FF2442',
    },
    {
      name: '哔哩哔哩',
      link: 'https://space.bilibili.com/143571804',
      icon: 'i-ri-bilibili-line',
      color: '#FB7299',
    },
    {
      name: '网易云音乐',
      link: 'https://music.163.com/#/playlist?id=619361927',
      icon: 'i-ri-netease-cloud-music-line',
      color: '#C20C0C',
    },
    {
      name: 'Steam',
      link: 'https://steamcommunity.com/id/byx2020/',
      icon: 'i-ri-steam-line',
      color: '#1B2838',
    },
    {
      name: 'GitHub',
      link: 'https://github.com/byx2020',
      icon: 'i-ri-github-line',
      color: '#181717',
    },
    {
      name: '边缘星墟',
      link: 'https://jq.qq.com/?_wv=1027&k=9StgNYMV',
      icon: 'i-ri-qq-line',
      color: '#12B7F5',
    },
  ],
  search: {
    enable: true,
    provider: 'fuse',
  },
  fuse: {
    // 默认 pages/**/*.md 会把条款页也收进来，仅索引文章
    pattern: 'pages/posts/**/*.md',
    options: {
      // 生成器以 includes('content') 判断是否写入正文，必须保留纯字符串 'content'
      keys: ['title', 'tags', 'excerpt', 'content'],
      threshold: 0.35,
      ignoreLocation: true,
    },
  },
  comment: {
    enable: true,
    lazy: true,
  },
  pageSize: 10,
  // 长代码块折叠阈值（px，约等于 15 行）→ 触发 Valaxy useCollapseCode 与主题旧站样式
  codeHeightLimit: 384,
  // 旧站文章列表按 publishDate 倒序，展示时优先用 updatedDate（归档按 updatedDate 优先分组并在页面内按年份倒序）
  orderBy: 'date',
  // 阅读时长与字数使用 Valaxy 原生 statistics，通过调整阅读速度尽量贴近旧站口径
  statistics: {
    enable: true,
    readTime: {
      speed: {
        cn: 200,
        en: 200,
      },
    },
  },
  mediumZoom: {
    enable: true,
    selector: '.markdown-body img:not(.no-zoom)',
    options: {
      background: 'hsl(var(--pure-background) / 0.9)',
    },
  },
  llms: {
    enable: true,
  },
})
