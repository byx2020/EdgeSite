import type { ThemeConfig } from 'valaxy-theme-pure'
import { defineValaxyConfig } from 'valaxy'
import { addonWaline } from 'valaxy-addon-waline'

export default defineValaxyConfig<ThemeConfig>({
  theme: 'pure',

  features: {
    // 单语站点，正文不包含 ::: zh-CN / ::: en 容器，关闭 CSS 单页国际化以减小运行时与样式开销
    cssI18n: false,
    // 关闭自动提取正文首图作为分享图，文章分享图由显式字段 / heroImage / 站点默认图决定
    extractFirstImage: false,
  },

  markdown: {
    // 正文外链追加主题样式箭头（对齐旧站 content.externalLinks）
    externalLinks: {
      class: 'pure-external-link',
    },
  },

  themeConfig: {
    colors: {
      primary: '#9200D1',
    },

    nav: [
      { text: '文章', link: '/posts' },
      { text: '友链', link: '/links' },
      { text: '关于', link: '/about' },
    ],

    footer: {
      since: 2020,
      powered: true,
      social: [
        {
          name: 'GitHub',
          link: 'https://github.com/byx2020',
          icon: 'i-ri-github-line',
        },
        {
          name: 'RSS',
          link: '/atom.xml',
          icon: 'i-ri-rss-line',
        },
      ],
    },

    home: {
      avatar: '/images/avatar.webp',
      author: '边缘星2020',
      socials: [
        {
          name: '邮箱',
          link: 'mailto:byx2020@outlook.es',
          icon: 'custom:email',
          color: '#0078D4',
          scale: 1.0125,
        },
        {
          name: '百度贴吧',
          link: 'https://tieba.baidu.com/home/main?id=tb.1.a19822cf.Zehl_-_tqj0LI8cqoJoGuw',
          icon: 'custom:tieba',
          color: '#306EFF',
          scale: 0.8416,
        },
        {
          name: '小红书',
          link: 'https://www.xiaohongshu.com/user/profile/65e42e85000000000500d20f',
          icon: 'custom:xiaohongshu',
          color: '#FF2442',
          scale: 0.9474,
        },
        {
          name: '哔哩哔哩',
          link: 'https://space.bilibili.com/143571804',
          icon: 'custom:bilibili',
          color: '#FB7299',
          scale: 0.8733,
        },
        {
          name: '网易云音乐',
          link: 'https://music.163.com/#/playlist?id=619361927',
          icon: 'custom:netease',
          color: '#C20C0C',
          scale: 0.8526,
        },
        {
          name: 'Steam',
          link: 'https://steamcommunity.com/id/byx2020/',
          icon: 'custom:steam',
          color: '#1B2838',
          darkColor: '#C7D5E0',
          scale: 0.9529,
        },
        {
          name: '边缘星墟',
          link: 'https://jq.qq.com/?_wv=1027&k=9StgNYMV',
          icon: 'custom:qq-group',
          color: '#12B7F5',
        },
      ],
      quote: {
        enable: true,
        server: '/quotes.json',
        fallback: ['唯见月寒日暖，来煎人寿'],
      },
      about: {
        title: '关于',
        paragraphs: [
          '技术宅 / 创作者 <del>/ 群史官</del>',
          '一个兴趣使然的多领域业余创作者，致力于在互联网上留下更多有用的东西。<br>本网站主要用于整理汇总我在网上各平台公开发布的文章和作品，目前仍在升级改造中，欢迎评论留言。',
        ],
        moreText: '更多我的信息',
        moreLink: '/about',
      },
      projects: {
        title: '主要',
        items: [
          {
            title: 'EdgeCloud文档',
            description: '自行搭建维护了六年的Q群工具型机器人，目前主要服务于起点书友群',
            link: 'https://docs.byx2020.com/',
            image: '/images/projects/wallhaven-gj7jee2_cr520x200.webp',
          },
          {
            title: '边缘星的杂货铺',
            description: '早年发布汉化和地图作品的主要渠道，一个免费且无广告的分享型网盘',
            link: 'http://byx2020.ysepan.com',
            image: '/images/projects/wh0_cr520x220.webp',
          },
          {
            title: '红警2尤复地图',
            description: '早年制作的红警战网多人防守任务地图，战网热度5w+，欢迎游玩体验',
            link: 'https://bbs.ra2ol.com/mapcenter/author.php?aid=68',
            image: '/images/projects/RA2map2_cr520x200.webp',
          },
          {
            title: '边缘短网址转换',
            description: '基于开源项目Sink部署，主要为机器人EdgeCloud提供长链接缩短服务',
            link: 'https://link.byx2020.com/_docs/scalar',
            image: '/images/projects/sink_520x200.webp',
          },
        ],
      },
      posts: {
        title: '文章',
        limit: 9,
        moreText: '更多我的文章',
        moreLink: '/posts',
      },
    },
  },

  addons: [
    addonWaline({
      serverURL: 'https://waline.byx2020.com/',
      // 评论 path 规则：addon 默认使用 route.path.replace(/\/$/, '') || '/'，
      // 与旧站 location.pathname.replace(/\/+$/, '') || '/' 一致（评论数据按无尾斜杠 key 存储）。
      cdn: 'https://cdn.jsdelivr.net/npm/',
      types: [],
      emoji: [
        'https://cdn.jsdelivr.net/npm/@waline/emojis@1.2.0/qq',
        'https://cdn.jsdelivr.net/npm/@waline/emojis@1.2.0/tieba',
        'https://cdn.jsdelivr.net/npm/@waline/emojis@1.2.0/bmoji',
        'https://cdn.jsdelivr.net/npm/@waline/emojis@1.2.0/weibo',
      ],
      reaction: ['/icons/heart-item.svg'],
      search: false,
      pageview: true,
      comment: true,
      imageUploader: false,
      showMeta: false,
      dark: 'html.dark',
      locale: {
        reaction0: '点赞',
        placeholder: '欢迎评论留言。\n（填写邮箱后可在评论区显示你的Gravatar头像，同时在你的评论被他人回复时会收到邮件通知，无需登录）',
      },
    }),
  ],
})
