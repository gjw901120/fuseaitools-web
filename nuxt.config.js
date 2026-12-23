// Midjourney 总开关：同时驱动下方 routeRules / prerender 与 runtimeConfig.public.midjourneyEnabled（勿再从 utils 文件 import，避免 Nitro dev 错误解析到 C:\\utils\\...）
const MIDJOURNEY_ENABLED = false

const midjourneyLegacyRedirects = MIDJOURNEY_ENABLED
  ? {
      '/home/midjourney-imagine': { redirect: { to: '/home/midjourney/imagine', statusCode: 301 } },
      '/home/midjourney-upscale': { redirect: { to: '/home/midjourney/upscale', statusCode: 301 } },
      '/home/midjourney-vary': { redirect: { to: '/home/midjourney/vary', statusCode: 301 } }
    }
  : {
      '/home/midjourney-imagine': { redirect: { to: '/home', statusCode: 302 } },
      '/home/midjourney-upscale': { redirect: { to: '/home', statusCode: 302 } },
      '/home/midjourney-vary': { redirect: { to: '/home', statusCode: 302 } }
    }

const midjourneyPrerenderRoutes = MIDJOURNEY_ENABLED
  ? [
      '/home/midjourney',
      '/home/midjourney/imagine',
      '/home/midjourney/upscale',
      '/home/midjourney/vary'
    ]
  : []

export default defineNuxtConfig({
  devtools: { enabled: true },
  ssr: true,

  // SEO：服务端 301 永久重定向（仅旧二级路径 -> 新三级路径；父路径 /home/{tool} 已改为静态详情页，不再 301）
  routeRules: {
    ...midjourneyLegacyRedirects,
    // 已删除的调试页：保留 301，避免曾被收录的 URL 直接变 404
    '/test-routes': { redirect: { to: '/', statusCode: 301 } },
    // 旧二级路径 -> 新三级路径
    '/home/suno-extend': { redirect: { to: '/home/suno/extend', statusCode: 301 } },
    '/home/suno-generate': { redirect: { to: '/home/suno/generate', statusCode: 301 } },
    '/home/suno-upload-cover': { redirect: { to: '/home/suno/upload-cover', statusCode: 301 } },
    '/home/suno-upload-extend': { redirect: { to: '/home/suno/upload-extend', statusCode: 301 } },
    '/home/suno-add-instrumental': { redirect: { to: '/home/suno/add-instrumental', statusCode: 301 } },
    '/home/suno-add-vocals': { redirect: { to: '/home/suno/add-vocals', statusCode: 301 } },
    '/home/veo3-extend': { redirect: { to: '/home/veo3/extend', statusCode: 301 } },
    '/home/veo3-text-to-video': { redirect: { to: '/home/veo3/text-to-video', statusCode: 301 } },
    '/home/veo3-first-and-last-to-video': { redirect: { to: '/home/veo3/first-and-last-to-video', statusCode: 301 } },
    '/home/veo3-reference-to-video': { redirect: { to: '/home/veo3/reference-to-video', statusCode: 301 } },
    '/home/runway-generate': { redirect: { to: '/home/runway/generate', statusCode: 301 } },
    '/home/runway-extend': { redirect: { to: '/home/runway/extend', statusCode: 301 } },
    '/home/runway-aleph': { redirect: { to: '/home/runway/aleph', statusCode: 301 } },
    '/home/nano-banana-edit': { redirect: { to: '/home/nano-banana/edit', statusCode: 301 } },
    '/home/nano-banana-pro': { redirect: { to: '/home/nano-banana/pro-generate', statusCode: 301 } },
    '/home/elevenlabs-multilingual-v2': { redirect: { to: '/home/elevenlabs/multilingual-v2', statusCode: 301 } },
    '/home/elevenlabs-turbo-2-5': { redirect: { to: '/home/elevenlabs/turbo-2-5', statusCode: 301 } },
    '/home/elevenlabs-speech-to-text': { redirect: { to: '/home/elevenlabs/speech-to-text', statusCode: 301 } },
    '/home/elevenlabs-sound-effect-v2': { redirect: { to: '/home/elevenlabs/sound-effect-v2', statusCode: 301 } },
    '/home/elevenlabs-audio-isolation': { redirect: { to: '/home/elevenlabs/audio-isolation', statusCode: 301 } },
    '/home/seedream/1-5-lite-text-to-image': { redirect: { to: '/home/seedream/5-lite-text-to-image', statusCode: 301 } },
    '/home/seedream/2-5-lite-image-to-image': { redirect: { to: '/home/seedream/5-lite-image-to-image', statusCode: 301 } },
    '/home/wan/v2-7-videoedit': { redirect: { to: '/home/wan/v2-7-video-edit', statusCode: 301 } }
  },

  nitro: {
    // 根据环境变量决定使用静态或服务器模式
    // Docker 运行时使用 node-server，否则使用 static
    // 生产若需 /api 接口（如 batch-upload），必须用 node-server 并让 CloudFront 将 /api/* 指到该 Node 源
    // Node + 静态：除 /api/* 外，务必将 /sitemap.xml 也指向同一 Node 源（GET/HEAD 均由 server/routes/sitemap.xml.* 处理）
    preset: process.env.NITRO_PRESET || 'static',
    // Node 模式下放宽请求体限制，避免大文件上传（如 batch-upload）被 403/413
    experimental: {
      maxRequestBodySize: 10 * 1024 * 1024 // 10MB
    },
    // prerender 前把后端全量文章路径注入初始路由集合。
    // 背景：nitro crawler 对 404/报错页不提取链接（generateRoute 在 _route.error 时提前 return），
    // 且深层 prevPath/nextPath 内链偶发漏追（如 claude-opus-4.5-vs 仅在文章间互链），
    // 纯靠 crawlLinks 发现文章会产生 sitemap 死链。后端 path 存在尾部换行脏数据，统一 trim 后用干净 slug。
    // 接口不可达时仅警告，回退到 crawler 追链，不阻断构建。
    hooks: {
      'prerender:routes': async (routes) => {
        const apiBase = process.env.NUXT_PUBLIC_API_BASE || 'https://api.fuseaitools.com/api'
        try {
          const res = await fetch(`${apiBase}/news/list?page=1&size=500`).then((r) => r.json())
          const records = res?.data?.records || []
          let added = 0
          for (const r of records) {
            const path = typeof r?.path === 'string' ? r.path.trim() : ''
            if (path && !routes.has(`/news/${path}`)) {
              routes.add(`/news/${path}`)
              added++
            }
          }
          console.log(`[prerender] news 路由注入：拉到 ${records.length} 篇，新增 ${added} 条`)
        } catch (e) {
          console.warn('[prerender] news list 拉取失败，回退到 crawler 追链：', e?.message || e)
        }
      }
    },
    prerender: {
      crawlLinks: true,
      // 如果路由不存在，不抛出错误（适用于 node-server preset）
      failOnError: false,
      routes: [
        '/',
        '/about',
        '/pricing',
        '/news',
        // 14 个工具二级静态详情页（模型介绍 + 功能入口）
        '/home/gpt',
        '/home/deepseek',
        '/home/claude',
        '/home/gemini',
        '/home/grok-chat',
        '/home/kimi',
        '/home/gpt-4o-image',
        '/home/gpt-image',
        '/home/ideogram',
        '/home/flux-kontext',
        '/home/nano-banana',
        '/home/imagen4',
        ...midjourneyPrerenderRoutes,
        '/home/suno',
        '/home/elevenlabs',
        '/home/veo3',
        '/home/runway',
        '/home/luma',
        '/home/sora',
        // 三级功能页
        '/home/gpt/generate',
        '/home/deepseek/generate',
        '/home/claude/generate',
        '/home/gemini/generate',
        '/home/grok-chat/generate',
        '/home/kimi/generate',
        '/home/gpt-4o-image/generate',
        '/home/gpt-image/generate',
        '/home/gpt-image/text-to-image',
        '/home/gpt-image/image-to-image',
        '/home/gpt-image/v2-text-to-image',
        '/home/gpt-image/v2-image-to-image',
        '/home/gpt-image/v2-5-flare-text-to-image',
        '/home/gpt-image/v2-5-flare-image-to-image',
        '/home/gpt-image/v2-5-sunburst-text-to-image',
        '/home/gpt-image/v2-5-sunburst-image-to-image',
        '/home/ideogram/generate',
        '/home/flux-kontext/generate',
        '/home/flux-kontext/flux-2-text-to-image',
        '/home/flux-kontext/flux-2-image-to-image',
        '/home/flux-kontext/flux-2-pro-text-to-image',
        '/home/flux-kontext/flux-2-pro-image-to-image',
        '/home/flux-kontext/flux-3-klein-text-to-image',
        '/home/flux-kontext/flux-3-klein-edit-image',
        '/home/elevenlabs/multilingual-v2',
        '/home/elevenlabs/turbo-2-5',
        '/home/elevenlabs/speech-to-text',
        '/home/elevenlabs/sound-effect-v2',
        '/home/elevenlabs/audio-isolation',
        '/home/nano-banana/generate',
        '/home/nano-banana/edit',
        '/home/nano-banana/pro-generate',
        '/home/nano-banana/nano-banana-2',
        '/home/nano-banana/nano-banana-2-lite',
        '/home/nano-banana/nano-banana-2-1',
        '/home/nano-banana/nano-banana-3',
        '/home/nano-banana/nano-banana-3-layer-decomposition',
        '/home/nano-banana/nano-banana-3-segment',
        '/home/nano-banana/nano-banana-3-upscale',
        '/home/veo3/text-to-video',
        '/home/veo3/first-and-last-to-video',
        '/home/veo3/reference-to-video',
        '/home/veo3/extend',
        '/home/runway/generate',
        '/home/runway/extend',
        '/home/runway/aleph',
        '/home/luma/generate',
        '/home/sora/text-to-video',
        '/home/sora/image-to-video',
        '/home/sora/pro-text-to-video',
        '/home/sora/pro-image-to-video',
        '/home/sora/watermark-remover',
        '/home/sora/pro-storyboard',
        '/home/wan',
        '/home/wan/2-7-image',
        '/home/wan/2-7-image-pro',
        '/home/wan/text-to-video',
        '/home/wan/image-to-video',
        '/home/wan/video-to-video',
        '/home/wan/v2-7-text-to-video',
        '/home/wan/v2-7-image-to-video',
        '/home/wan/v2-7-video-edit',
        '/home/wan/v2-7-r2v',
        '/home/wan/v3-0-video',
        '/home/wan/v3-0-video-prime',
        '/home/seedance',
        '/home/seedance/v1-lite-text-to-video',
        '/home/seedance/v1-lite-image-to-video',
        '/home/seedance/v1-pro-text-to-video',
        '/home/seedance/v1-pro-image-to-video',
        '/home/seedance/v1-pro-fast-image-to-video',
        '/home/seedance/v1-5-pro',
        '/home/seedance/v2-fast',
        '/home/seedance/v2',
        '/home/seedance/v2-5',
        '/home/seedance/v2-6',
        '/home/seedance/v2-mini',
        '/home/happy-horse',
        '/home/happy-horse/v1-text-to-video',
        '/home/happy-horse/v1-image-to-video',
        '/home/happy-horse/v1-reference-to-video',
        '/home/happy-horse/v1-video-edit',
        '/home/happy-horse/v1-1-text-to-video',
        '/home/happy-horse/v1-1-image-to-video',
        '/home/happy-horse/v1-1-reference-to-video',
        '/home/seedream',
        '/home/seedream/5-lite-text-to-image',
        '/home/seedream/5-lite-image-to-image',
        '/home/seedream/5-pro-text-to-image',
        '/home/seedream/5-pro-image-to-image',
        '/home/seedream/5-pro-layer-decomposition',
        '/home/seedream/5-flash-text-to-image',
        '/home/seedream/5-flash-image-to-image',
        '/home/seedream/5-flash-layer-decomposition',
        '/home/seedream/5-5-text-to-image',
        '/home/seedream/5-5-image-to-image',
        '/home/seedream/5-5-layer-decomposition',
        '/home/qwen',
        '/home/qwen/text-to-image',
        '/home/qwen/image-to-image',
        '/home/qwen/image-edit',
        '/home/qwen/z-image',
        '/home/qwen/v2-text-to-image',
        '/home/qwen/v2-image-edit',
        '/home/qwen/v21-text-to-image',
        '/home/qwen/v21-image-to-image',
        '/home/qwen/v3-text-to-image',
        '/home/qwen/v3-image-to-image',
        '/home/qwen/v3-pro-text-to-image',
        '/home/qwen/v3-pro-image-to-image',
        // Grok（补齐此前未登记的父页与子页）
        '/home/grok',
        '/home/grok/text-to-image',
        '/home/grok/image-to-image',
        '/home/grok/image-2-0-text-to-image',
        '/home/grok/image-2-0-image-edit',
        '/home/grok/image-2-0-segment-edit',
        '/home/grok/text-to-video',
        '/home/grok/image-to-video',
        '/home/grok/video-1-5-preview',
        '/home/grok/upscale',
        '/home/grok/extend',
        // Ideogram 三级功能页
        '/home/ideogram/v3-text-to-image',
        '/home/ideogram/v3-edit',
        '/home/ideogram/v3-remix',
        '/home/ideogram/v3-reframe',
        '/home/ideogram/character',
        '/home/ideogram/character-edit',
        '/home/ideogram/character-remix',
        // Kling（含 3.0 Omni 四变体）
        '/home/kling',
        '/home/kling/v2-5-turbo-text-to-video-pro',
        '/home/kling/v2-5-turbo-image-to-video-pro',
        '/home/kling/v2-6-text-to-video',
        '/home/kling/v2-6-image-to-video',
        '/home/kling/v2-6-motion-control',
        '/home/kling/v3-0-motion-control',
        '/home/kling/v3-0-video',
        '/home/kling/v3-turbo-text-to-video',
        '/home/kling/v3-turbo-image-to-video',
        '/home/kling/3-0-omni-text-to-video',
        '/home/kling/3-0-omni-image-to-video',
        '/home/kling/3-0-omni-reference-to-video',
        '/home/kling/3-0-omni-transformation',
        '/home/kling/ai-avatar-standard',
        '/home/kling/ai-avatar-pro',
        '/home/kling/4-0-flash-keyframe-to-video',
        '/home/kling/4-0-flash-reference-to-video',
        '/home/kling/4-0-keyframe-to-video',
        '/home/kling/4-0-reference-to-video',
        '/home/kling/4-0-image',
        // Hailuo
        '/home/hailuo',
        '/home/hailuo/image-to-video-standard',
        '/home/hailuo/image-to-video-pro',
        // Omnihuman
        '/home/omnihuman',
        '/home/omnihuman/1-5',
        '/home/omnihuman/2-0',
        // GeminiOmni
        '/home/gemini-omni',
        '/home/gemini-omni/1-2',
        '/home/gemini-omni/extend',
        // Vidu
        '/home/vidu',
        '/home/vidu/q4-image-to-video',
        '/home/vidu/q4-reference-to-video',
        // PixVerse
        '/home/pixverse',
        '/home/pixverse/v6-text-to-video',
        '/home/pixverse/v6-image-to-video',
        '/home/pixverse/v6-transition',
        '/home/pixverse/v6-extend',
        '/home/pixverse/v6-reference-to-video',
        '/home/pixverse/v6-max-text-to-video',
        '/home/pixverse/v6-max-image-to-video',
        // HappyWan
        '/home/happywan',
        '/home/happywan/video',
        '/home/happywan/video-prime',
        // SeedAudio（Seed Audio 1.5）
        '/home/seed-audio',
        '/home/seed-audio/text-to-audio',
        '/home/seed-audio/video-to-audio',
        '/home/seed-audio/video-dubbing',
        '/home/seed-audio/audio-separation',
        '/home/imagen4/imagen4-generate',
        '/home/imagen4/imagen4-fast',
        '/home/imagen4/imagen4-ultra',
        '/home/suno/generate',
        '/home/suno/extend',
        '/home/suno/upload-cover',
        '/home/suno/upload-extend',
        '/home/suno/add-instrumental',
        '/home/suno/add-vocals'
      ]
    }
  },

  css: [
    '@/assets/css/container.css',
    '@/assets/css/main.css',
    // 移动端全局基础层：必须晚于 container.css，以便用 !important 覆盖 .simply-container 的硬编码内边距
    '@/assets/css/mobile-base.css',
    '@/assets/css/flux-theme.css',
    '@/assets/css/flux-content-pages.css',
    // 工具页壳层布局（原 153 个 pages 内联 .tool-page scoped 样式外提，三变体独立类）
    '@/assets/css/tool-page.css'
  ],

  modules: ['@nuxt/eslint'],

  app: {
    head: {
      title: 'FuseAITools: The All-in-One AI Platform',
      htmlAttrs: {
        lang: 'en'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { hid: 'description', name: 'description', content: 'all-in-one platform integrating top AI models like ChatGPT, Claude, Veo3, Elevenlabs, and Suno. Use visual workflows and one account to save costs and boost efficiency in creation, coding, and data analysis.' },
        { name: 'keywords', content: 'all-in-one platform, chat models, video models, image models, radio models, simply ai tools' },
        { name: 'theme-color', content: '#667eea' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
        { name: 'apple-mobile-web-app-title', content: 'FuseAI Tools' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon.png' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
        }
      ],
      script: [
        {
          src: 'https://analytics.ahrefs.com/analytics.js',
          'data-key': 'AynByJ5ihweg+owtq6NJnw',
          async: true
        }
      ]
    }
  },

  // 生产 API 基地址带 /api 前缀，与后端路径一致（如 /api/common/models/tree）
  // 构建时：若未设置 NUXT_PUBLIC_API_BASE，则根据 NODE_ENV 决定。生产构建请使用 NODE_ENV=production 或显式设置 NUXT_PUBLIC_API_BASE=https://api.fuseaitools.com/api
  // 客户端：useApi / useBatchUploadUrl 会根据当前域名（www.fuseaitools.com）再次修正，避免构建时 apiBase 错误导致请求 127.0.0.1
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE
        || (process.env.NODE_ENV === 'production' ? 'https://api.fuseaitools.com/api' : 'http://127.0.0.1:8080/api'),
      midjourneyEnabled: MIDJOURNEY_ENABLED
    }
  }
})