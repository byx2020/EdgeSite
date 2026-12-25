import { defineValaxyConfig } from 'valaxy'
import { addonWaline } from 'valaxy-addon-waline'

export default defineValaxyConfig({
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
      dark: 'html.dark',
      locale: {
        reaction0: '点赞',
        placeholder: '欢迎评论留言。\n（填写邮箱后可在评论区显示你的Gravatar头像，同时在你的评论被他人回复时会收到邮件通知，无需登录）',
      },
    }),
  ],
})
