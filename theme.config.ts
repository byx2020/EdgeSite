import { defineThemeConfig } from 'valaxy-theme-pure'

/**
 * Pure 主题配置（集中维护主题专属选项；站点身份与通用设置见 site.config.ts）
 */
export default defineThemeConfig({
  // 全站统一字体（可选）：填写字体名、字体名数组或完整 CSS 字体栈（含通用族，如 serif / sans-serif）；
  // 留空或删除此项时回退内置「系统字体优先」栈，代码块等宽字体不受影响。
  // font: 'PingFang SC',

  // 全站日期格式（默认 yyyy年MM月dd日；可改为 yyyy/MM/dd、yyyy-MM-dd 等）
  // dateFormat: 'yyyy/MM/dd',

  // 吸顶导航栏与移动端展开菜单：不透明度（0–1，默认 0.5）、模糊半径（0–20px，默认 6，0 关闭模糊）
  header: {
    backgroundOpacity: 0.5,
    backgroundBlur: 6,
  },

  colors: {
    primary: '#9200D1',
  },

  // 文章正文首行缩进：全站开启；单篇可用 frontmatter.firstLineIndent 关闭
  post: {
    firstLineIndent: true,
  },

  // Waline 评论时间格式：'theme' 跟随全站 dateFormat（默认）；也可填 'yyyy/MM/dd' 等格式，false 关闭
  comments: {
    walineDateFormat: 'theme',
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
        name: '边缘星云(Q群)',
        link: 'https://jq.qq.com/?_wv=1027&k=ZVt5LPDq',
        icon: 'custom:qq-group',
        scale: 1.2,
      },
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
    // 首页区块标题列宽度（标题文案与右侧卡片之间的留白）；主题默认 80px，此处显式保持与默认值一致
    sectionTitleWidth: 80,
    // 静态首帧海报：SSR 首屏立即显示，同时作为 feed 图标与加载失败兜底
    avatar: '/images/avatar.webp',
    // 动态头像：页面加载完成后的空闲时段低优先级加载，解码完成后淡入循环播放；文件名含内容哈希
    avatarAnimated: '/images/avatar-anim.c19dc5bd.webp',
    // 低像素密度屏幕（devicePixelRatio ≤ 1.5）使用 180×180 小图减少流量；高像素密度屏幕仍用上方 360×360 原图
    avatarAnimatedSmall: '/images/avatar-anim-180.7986b79a.webp',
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
        name: '边缘星云(Q群)',
        link: 'https://jq.qq.com/?_wv=1027&k=ZVt5LPDq',
        icon: 'custom:qq-group',
        color: '#12B7F5',
        flip: true,
      },
    ],
    quote: {
      enable: true,
      server: '/quotes.json',
      fallback: ['唯见月寒日暖，来煎人寿'],
      // 开启重访刷新：返回/重新进入首页时换一条不同于上次的语录，并在会话内缓存语录列表避免重复请求
      refresh: true,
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
          link: 'https://docs.byx2020.com/ec/',
          image: '/images/projects/edgecloud-800-f1983052.webp',
          imageSrcset: '/images/projects/edgecloud-400-1e7ce550.webp 400w, /images/projects/edgecloud-800-f1983052.webp 800w',
          imageSizes: '(min-width: 1024px) 388px, (min-width: 768px) calc(40vw - 68px), (min-width: 640px) calc(50vw - 34px), calc(100vw - 32px)',
        },
        {
          title: '边缘星的杂货铺',
          description: '早年发布汉化和地图作品的主要渠道，一个免费且无广告的分享型网盘',
          link: 'http://byx2020.ysepan.com',
          image: '/images/projects/ysepan-800-616a5ce0.webp',
          imageSrcset: '/images/projects/ysepan-400-f1bdc0be.webp 400w, /images/projects/ysepan-800-616a5ce0.webp 800w',
          imageSizes: '(min-width: 1024px) 388px, (min-width: 768px) calc(40vw - 68px), (min-width: 640px) calc(50vw - 34px), calc(100vw - 32px)',
        },
        {
          title: '红警2尤复地图',
          description: '早年制作的红警战网多人防守任务地图，战网热度5w+，欢迎游玩体验',
          link: 'https://bbs.ra2ol.com/mapcenter/author.php?aid=68',
          image: '/images/projects/ra2map-800-3ca808b3.webp',
          imageSrcset: '/images/projects/ra2map-400-27da24ac.webp 400w, /images/projects/ra2map-800-3ca808b3.webp 800w',
          imageSizes: '(min-width: 1024px) 388px, (min-width: 768px) calc(40vw - 68px), (min-width: 640px) calc(50vw - 34px), calc(100vw - 32px)',
        },
        {
          title: 'Valaxy-Theme-Pure',
          description: '复刻自 astro-theme-pure 的 Valaxy 博客主题，配置优先、SSG 就绪',
          link: 'https://docs.byx2020.com/pure/',
          image: '/images/projects/valaxy-pure-800-05491c5b.webp',
          imageSrcset: '/images/projects/valaxy-pure-400-ca26a7b3.webp 400w, /images/projects/valaxy-pure-800-05491c5b.webp 800w',
          imageSizes: '(min-width: 1024px) 388px, (min-width: 768px) calc(40vw - 68px), (min-width: 640px) calc(50vw - 34px), calc(100vw - 32px)',
        },
      ],
    },
    posts: {
      title: '文章列表',
      limit: 9,
      moreText: '更多我的文章',
      moreLink: '/posts',
    },
    // 首页「子站列表」区块（位于文章列表之后）：标题为域名，简介以「站点名：」开头；
    // 底部圆形按钮类型支持 github / site / doc / release，背景图位于 public/images/sites/
    sites: {
      title: '子站列表',
      items: [
        {
          title: 'docs.byx2020.com',
          description: '文档站：汇总收录一些QQ机器人、网站主题相关的文档',
          link: 'https://docs.byx2020.com/',
          background: '/images/sites/docs.svg',
          links: [
            { type: 'site', href: 'https://docs.byx2020.com/' },
            { type: 'github', href: 'https://github.com/byx2020/EdgeDocs' },
          ],
        },
        {
          title: 'link.byx2020.com',
          description: '链接站：基于Sink构建的短链接与访问统计服务',
          link: 'https://link.byx2020.com/',
          background: '/images/sites/link.svg',
          links: [
            { type: 'site', href: 'https://link.byx2020.com/' },
            { type: 'github', href: 'https://github.com/miantiao-me/Sink' },
          ],
        },
        {
          title: 'note.byx2020.com',
          description: '笔记站：基于EdgeEver构建的现代化开源笔记和AI原生知识库',
          link: 'https://note.byx2020.com/',
          background: '/images/sites/note.svg',
          links: [
            { type: 'site', href: 'https://note.byx2020.com/' },
            { type: 'github', href: 'https://github.com/tianma-if/edgeever' },
          ],
        },
        {
          title: 'todo.byx2020.com',
          description: '待办站：基于YunToDo构建的轻量跨端待办工作台',
          link: 'https://todo.byx2020.com/',
          background: '/images/sites/todo.svg',
          links: [
            { type: 'site', href: 'https://todo.byx2020.com/' },
            { type: 'github', href: 'https://github.com/YunLeFun/todo' },
          ],
        },
        {
          title: 'chat.byx2020.com',
          description: '聊天站：基于EdgeChat构建、可与TG双向桥接的加密即时聊天系统',
          link: 'https://chat.byx2020.com/',
          background: '/images/sites/chat.svg',
          links: [
            { type: 'site', href: 'https://chat.byx2020.com/' },
            { type: 'github', href: 'https://github.com/aozorae/Edgechat' },
          ],
        },
      ],
    },
  },
})
