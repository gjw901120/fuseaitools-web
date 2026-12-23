import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useState } from 'nuxt/app'
import { useApi } from '~/composables/useApi'
import { useAuth } from '~/composables/useAuth'
import { useDateFormat } from '~/composables/useDateFormat'
import { routeToToolMap } from '~/constants/routeToToolMap'
export const useHomeLayout = () => {
  const midjourneyEnabled = Boolean(useRuntimeConfig().public.midjourneyEnabled)

  const router = useRouter()
  const route = useRoute()
  const { get } = useApi()
  const { isAuthenticated } = useAuth()

  // API category -> 路由（历史记录点击跳转，仅用分类即可）
  const categoryToRoute = {
    'GPT': '/home/gpt/generate',
    'DeepSeek': '/home/deepseek/generate',
    'Deepseek': '/home/deepseek/generate',
    'Claude': '/home/claude/generate',
    'Gemini': '/home/gemini/generate',
    // 后端 models_category.name 为 'Grok Chat'（与图像/视频工具的 'Grok' 区分），前端 key 必须逐字一致
    'Grok Chat': '/home/grok-chat/generate',
    'Kimi': '/home/kimi/generate',
    'Veo3': '/home/veo3/text-to-video',
    'Runway': '/home/runway/generate',
    'Luma': '/home/luma/generate',
    'Midjourney': '/home/midjourney/imagine',
    'GPT 4o Image': '/home/gpt-4o-image/generate',
    'GPT Image': '/home/gpt-image/text-to-image',
    'Ideogram': '/home/ideogram/v3-text-to-image',
    'Flux Kontext': '/home/flux-kontext/generate',
    'Nano Banana': '/home/nano-banana/generate',
    'Suno': '/home/suno/generate',
    'Elevenlabs': '/home/elevenlabs/multilingual-v2',
    'ElevenLabs': '/home/elevenlabs/multilingual-v2',
    'Sora': '/home/sora/text-to-video',
    'Wan': '/home/wan/2-7-image',
    'Wan Image': '/home/wan/2-7-image',
    'WanVideo': '/home/wan/text-to-video',
    'Seedance': '/home/seedance/v1-lite-text-to-video',
    'Hailuo': '/home/hailuo/image-to-video-pro',
    'HappyHorse': '/home/happy-horse/v1-text-to-video',
    'Happy Horse': '/home/happy-horse/v1-text-to-video',
    'Kling': '/home/kling/v2-5-turbo-image-to-video-pro',
    'Seedream': '/home/seedream/5-lite-text-to-image',
    'Qwen': '/home/qwen/text-to-image',
    'Imagen4': '/home/imagen4/imagen4-generate',
    'Grok': '/home/grok/text-to-image',
    'Omnihuman': '/home/omnihuman/1-5',
    'GeminiOmni': '/home/gemini-omni/1-2',
    'Vidu': '/home/vidu/q4-image-to-video',
    'PixVerse': '/home/pixverse/v6-text-to-video',
    'HappyWan': '/home/happywan/video',
    'SeedAudio': '/home/seed-audio/text-to-audio'
  }

  // API category -> 类型（用于图标）
  const categoryToType = {
    'GPT': 'chat', 'DeepSeek': 'chat', 'Deepseek': 'chat', 'Claude': 'chat', 'Gemini': 'chat',
    'Grok Chat': 'chat', 'Kimi': 'chat',
    'Veo3': 'video', 'Runway': 'video', 'Luma': 'video', 'Sora': 'video', 'Wan': 'image', 'Wan Image': 'image', 'WanVideo': 'video', 'Seedance': 'video', 'Hailuo': 'video', 'HappyHorse': 'video', 'Happy Horse': 'video', 'Omnihuman': 'video', 'GeminiOmni': 'video', 'Vidu': 'video', 'PixVerse': 'video', 'HappyWan': 'video',
    'Midjourney': 'image', 'GPT 4o Image': 'image', 'GPT Image': 'image', 'Ideogram': 'image', 'Flux Kontext': 'image', 'Nano Banana': 'image', 'Seedream': 'image', 'Qwen': 'image', 'Imagen4': 'image', 'Grok': 'image',
    'Suno': 'audio', 'Elevenlabs': 'audio', 'ElevenLabs': 'audio', 'SeedAudio': 'audio'
  }

  // API category -> public/tools-logo 图标路径（History 下方展示）
  const categoryToLogo = {
    'GPT': '/tools-logo/ChatGpt.png',
    'DeepSeek': '/tools-logo/Deepseek.png',
    'Deepseek': '/tools-logo/Deepseek.png',
    'Claude': '/tools-logo/Claude.png',
    'Gemini': '/tools-logo/Gemini.png',
    'Veo3': '/tools-logo/Veo.png',
    'Runway': '/tools-logo/Runway.png',
    'Luma': '/tools-logo/Luma.png',
    'Sora': '/tools-logo/sora.png',
    'Wan': '/tools-logo/Wan.png',
    'Wan Image': '/tools-logo/Wan.png',
    'Seedance': '/tools-logo/Seedance.png',
    'Hailuo': '/tools-logo/Hailuo.png',
    'HappyHorse': '/tools-logo/HappyHorse.png',
    'Happy Horse': '/tools-logo/HappyHorse.png',
    'Kling': '/tools-logo/Kling.png',
    'Seedream': '/tools-logo/Seedream.png',
    'Qwen': '/tools-logo/QWen.png',
    'Midjourney': '/tools-logo/Midjourney.png',
    'GPT 4o Image': '/tools-logo/ChatGPT4OImage.png',
    'GPT Image': '/tools-logo/GPTImage.png',
    'Ideogram': '/tools-logo/Ideogram.png',
    'Flux Kontext': '/tools-logo/FluxKontext.png',
    'Nano Banana': '/tools-logo/NanoBanana.png',
    'Suno': '/tools-logo/suno.png',
    'Elevenlabs': '/tools-logo/Elevenlabs.png',
    'ElevenLabs': '/tools-logo/Elevenlabs.png',
    'Imagen4': '/tools-logo/Imagen4.png',
    'Grok': '/tools-logo/Grok.png',
    'Grok Chat': '/tools-logo/Grok.png',
    'Kimi': '/tools-logo/Kimi.svg',
    'Omnihuman': '/tools-logo/Omnihuman.png',
    'GeminiOmni': '/tools-logo/GeminiOmni.svg',
    'Vidu': '/tools-logo/Vidu.png',
    'PixVerse': '/tools-logo/PixVerse.svg',
    'HappyWan': '/tools-logo/HappyWan.png',
    'SeedAudio': '/tools-logo/Seed.png'
  }

  // 工具名称到路由的映射（导航用）
  const toolRouteMap = {
    'Veo3': '/home/veo3/text-to-video',
    'Runway': '/home/runway/generate',
    'Luma': '/home/luma/generate',
    'Midjourney': '/home/midjourney/imagine',
    'GPT 4o Image': '/home/gpt-4o-image/generate',
    'GPT Image': '/home/gpt-image/text-to-image',
    'Ideogram': '/home/ideogram/v3-text-to-image',
    'Flux Kontext': '/home/flux-kontext/generate',
    'Nano Banana': '/home/nano-banana/generate',
    'Elevenlabs': '/home/elevenlabs/multilingual-v2',
    'Suno': '/home/suno/generate',
    'Sora': '/home/sora/text-to-video',
    'Wan': '/home/wan/2-7-image',
    'WanVideo': '/home/wan/text-to-video',
    'Seedance': '/home/seedance/v1-lite-text-to-video',
    'Hailuo': '/home/hailuo/image-to-video-pro',
    'HappyHorse': '/home/happy-horse/v1-text-to-video',
    'Happy Horse': '/home/happy-horse/v1-text-to-video',
    'Kling': '/home/kling/v2-5-turbo-image-to-video-pro',
    'Seedream': '/home/seedream/5-lite-text-to-image',
    'Qwen': '/home/qwen/text-to-image',
    'Imagen4': '/home/imagen4/imagen4-generate',
    'Grok': '/home/grok/text-to-image',
    'GrokVideo': '/home/grok/text-to-video',
    'KlingImage': '/home/kling/4-0-image',
    'Omnihuman': '/home/omnihuman/1-5',
    'GeminiOmni': '/home/gemini-omni/1-2',
    'Vidu': '/home/vidu/q4-image-to-video',
    'PixVerse': '/home/pixverse/v6-text-to-video',
    'HappyWan': '/home/happywan/video',
    'SeedAudio': '/home/seed-audio/text-to-audio',
    // Chat tools
    'GPT': '/home/gpt/generate',
    'Deepseek': '/home/deepseek/generate',
    'Claude': '/home/claude/generate',
    'Gemini': '/home/gemini/generate',
    'Grok Chat': '/home/grok-chat/generate',
    'Kimi': '/home/kimi/generate'
  }

  // 响应式数据
  const selectedCategory = ref(1)
  const selectedTool = ref(1)

  // 分页相关（历史记录 10 条一页）；与 lastHistoryLoadAt 一致用 useState，切换 tab 不丢数据、不重复请求
  const currentPage = useState('home-history-current-page', () => 1)
  const itemsPerPage = 10
  const isLoading = ref(false)
  const historyHasMore = useState('home-history-has-more', () => true)

  // 导航项目
  const navItems = ref([
    {
      id: 1,
      name: 'All',
      type: 'all',
      icon: 'fas fa-th'
    },
    {
      id: 2,
      name: 'Chat',
      type: 'chat',
      icon: 'fas fa-comments'
    },
    {
      id: 3,
      name: 'Image',
      type: 'image',
      icon: 'fas fa-image'
    },
    {
      id: 4,
      name: 'Audio',
      type: 'audio',
      icon: 'fas fa-microphone'
    },
    {
      id: 5,
      name: 'Video',
      type: 'video',
      icon: 'fas fa-video'
    }
  ])

  // 所有工具数据
  const allToolsList = [
    // Chat 工具
    {
      id: 1,
      name: 'GPT',
      type: 'chat',
      description: 'The OpenAI GPT series represents the most advanced conversational AI available today, combining code generation, creative writing, mathematical reasoning, and complex problem-solving in one platform.',
      icon: '/tools-logo/ChatGpt.png',
      rating: 4.9,
      usageCount: 1250
    },
    {
      id: 2,
      name: 'Deepseek',
      type: 'chat',
      description: 'DeepSeek delivers strong code intelligence and long-context reasoning: trained on massive code and text, it excels at multi-language programming (80+ languages), debugging, and mathematical reasoning. Open and commercially friendly, it rivals top closed-source models on coding benchmarks. Use DeepSeek on FuseAITools for development support, deep analysis, and creative writing with long-context applications.',
      icon: '/tools-logo/Deepseek.png',
      rating: 4.8,
      usageCount: 890
    },
    {
      id: 3,
      name: 'Claude',
      type: 'chat',
      description: 'Anthropic\'s Claude is built for nuanced conversation, long documents, and helpful, accurate outputs. Strong on coding, analysis, and multilingual dialogue, with vision to read PDFs, charts, and diagrams.',
      icon: '/tools-logo/Claude.png',
      rating: 4.8,
      usageCount: 980
    },
    {
      id: 4,
      name: 'Gemini',
      type: 'chat',
      description: 'Google\'s Gemini brings native multimodal understanding and agentic capabilities: text, image, audio, and video in one architecture; tool use (Search, Maps, code execution); and multi-step reasoning under user oversight. Gemini 2.0 is tuned for the agentic era—context understanding, planning ahead, and supervised actions. Use Gemini on FuseAITools for chat, coding, research, and any task that benefits from grounding and tools.',
      icon: '/tools-logo/Gemini.png',
      rating: 4.7,
      usageCount: 680
    },
    {
      id: 29,
      name: 'Grok Chat',
      type: 'chat',
      description: 'xAI\'s Grok is built for real-time conversation: strong on current events, science and coding, with a direct answering style and long-context reasoning. The Grok 4 series runs on the OpenAI Responses protocol with switchable deep thinking, and takes documents and images as input.',
      icon: '/tools-logo/Grok.png',
      rating: 4.7,
      usageCount: 0
    },
    {
      id: 30,
      name: 'Kimi',
      type: 'chat',
      description: 'Moonshot\'s Kimi is a long-context reasoning model built for document-heavy work: read whole manuals, codebases, and reports in one pass, and stream its thinking content so you can inspect how an answer was reached.',
      icon: '/tools-logo/Kimi.svg',
      rating: 4.7,
      usageCount: 0
    },
    // Image 工具
    {
      id: 6,
      name: 'GPT 4o Image',
      type: 'image',
      description: 'OpenAI image generation model',
      icon: '/tools-logo/ChatGPT4OImage.png',
      rating: 4.7,
      usageCount: 750
    },
    {
      id: 16,
      name: 'GPT Image',
      type: 'image',
      description: 'GPT Image is OpenAI\'s flagship image generation model for high-quality image creation and precise image editing, with strong instruction following and improved text rendering.',
      icon: '/tools-logo/ChatGpt.png',
      rating: 4.7,
      usageCount: 0
    },
    {
      id: 17,
      name: 'Ideogram',
      type: 'image',
      description: 'Ideogram  is  image generation model, offering text-to-image, image editing, reframing, and remixing with improved consistency and creative control.',
      icon: '/tools-logo/Ideogram.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 7,
      name: 'Flux Kontext',
      type: 'image',
      description: 'High-quality image generation model',
      icon: '/tools-logo/FluxKontext.png',
      rating: 4.6,
      usageCount: 850
    },
    {
      id: 8,
      name: 'Nano Banana',
      type: 'image',
      description: 'Lightweight image generation tool',
      icon: '/tools-logo/NanoBanana.png',
      rating: 4.5,
      usageCount: 560
    },
    {
      id: 15,
      name: 'Midjourney',
      type: 'image',
      description: 'AI image generation platform',
      icon: '/tools-logo/Midjourney.png',
      rating: 4.8,
      usageCount: 1200
    },
    // Audio 工具
    {
      id: 10,
      name: 'Suno',
      type: 'audio',
      description: 'AI music generation tool',
      icon: '/tools-logo/suno.png',
      rating: 4.8,
      usageCount: 780
    },
    {
      id: 11,
      name: 'Elevenlabs',
      type: 'audio',
      description: 'AI voice synthesis tool',
      icon: '/tools-logo/Elevenlabs.png',
      rating: 4.8,
      usageCount: 920
    },
    // Video 工具
    {
      id: 12,
      name: 'Veo3',
      type: 'video',
      description: 'Google AI video generation tool',
      icon: '/tools-logo/Veo.png',
      rating: 4.8,
      usageCount: 650
    },
    {
      id: 13,
      name: 'Runway',
      type: 'video',
      description: 'AI video editing tool',
      icon: '/tools-logo/Runway.png',
      rating: 4.7,
      usageCount: 720
    },
    {
      id: 14,
      name: 'Luma',
      type: 'video',
      description: '3D video generation tool',
      icon: '/tools-logo/Luma.png',
      rating: 4.6,
      usageCount: 650
    },
    {
      id: 23,
      name: 'Sora',
      type: 'video',
      description: 'Sora 2 video generation (Text-to-Video / Image-to-Video)',
      icon: '/tools-logo/Veo.png',
      rating: 4.7,
      usageCount: 0
    },
    {
      id: 24,
      name: 'Wan',
      type: 'image',
      description: 'Wan AI image: 2.7 image generation and image editing (Image / Image Pro)',
      icon: '/tools-logo/Wan.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 27,
      name: 'Wan',
      routeKey: 'WanVideo',
      type: 'video',
      description: 'Wan AI video: text-to-video, image-to-video, video-to-video',
      icon: '/tools-logo/Wan.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 18,
      name: 'Seedance',
      type: 'video',
      description: 'Seedance v1 Lite & Pro: text-to-video, image-to-video',
      icon: '/tools-logo/Seedance.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 21,
      name: 'Hailuo',
      type: 'video',
      description: 'Hailuo is MiniMax\'s high-fidelity AI video generation model designed to create realistic motion, expressive characters, and cinematic visuals. It supports both text-to-video and image-to-video, handling complex movements, lighting changes, and detailed facial expressions with stability and consistency.',
      icon: '/tools-logo/Hailuo.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 28,
      name: 'HappyHorse',
      type: 'video',
      description: 'HappyHorse video: v1 text-to-video, image-to-video, reference-to-video, and video-edit.',
      icon: '/tools-logo/HappyHorse.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 22,
      name: 'Kling',
      type: 'video',
      description: 'Kling is the latest AI video generation model from Kuaishou Kling, designed for text-to-video and image-to-video creation. Compared to earlier versions, it features better prompt adherence, more fluid motion, consistent artistic styles, and realistic physics simulation.',
      icon: '/tools-logo/Kling.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      // 图像通道独立身份（同 Grok/GrokVideo 模式）：/home/kling/4-0-image 归入 Image 分类
      id: 36,
      name: 'Kling',
      routeKey: 'KlingImage',
      type: 'image',
      description: 'Kling image: 4.0 text-to-image, image-to-image and subject referencing, up to 8K with 2–10 coherent images per run',
      icon: '/tools-logo/Kling.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 19,
      name: 'Seedream',
      type: 'image',
      description: 'Seedream 5 Lite: text-to-image, image-to-image',
      icon: '/tools-logo/Seedream.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 20,
      name: 'Qwen',
      type: 'image',
      description: 'Qwen image: text-to-image, image-to-image, image-edit, Z-Image',
      icon: '/tools-logo/QWen.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 23,
      name: 'Imagen4',
      type: 'image',
      description: 'Imagen4 series: generate, fast, ultra',
      icon: '/tools-logo/Imagen4.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 25,
      name: 'Grok',
      type: 'image',
      description: 'Grok image: text-to-image, image-to-image',
      icon: '/tools-logo/Grok.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 26,
      name: 'Grok',
      routeKey: 'GrokVideo',
      type: 'video',
      description: 'Grok video: text-to-video, image-to-video, video 1.5 preview, upscale, extend',
      icon: '/tools-logo/Grok.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 30,
      name: 'Omnihuman',
      type: 'video',
      description: 'Omnihuman audio-driven digital human video by ByteDance: 1.5 portrait animation and 2.0 audio-to-video, lip-synced to your own audio track with per-second billing.',
      icon: '/tools-logo/Omnihuman.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 31,
      name: 'GeminiOmni',
      type: 'video',
      description: 'Gemini Omni Flash 1.2 unified-entry video by Google: text, reference images, character, first/last frame and video edit in one entry, plus extend from a prior task. Per-second billing by resolution.',
      icon: '/tools-logo/GeminiOmni.svg',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 32,
      name: 'Vidu',
      type: 'video',
      description: 'Vidu Q4 video by Vidu: image-to-video that inherits the first-frame aspect ratio, and reference-to-video that stitches up to 15 reference images with up to 3 voice clips. Per-second billing by resolution.',
      icon: '/tools-logo/Vidu.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 33,
      name: 'PixVerse',
      type: 'video',
      description: 'PixVerse V6 video family: text, image, first/last-frame transition, extend, multi-reference fusion, plus V6 Max text and image variants. 360p–1080p output with optional synced audio, billed per second by quality and audio.',
      icon: '/tools-logo/PixVerse.svg',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 34,
      name: 'HappyWan',
      type: 'video',
      description: 'HappyWan unified-entry video: text, first/last frame and full reference workflows (50 images, 10 videos, 10 audio) with auto/reference/edit/extend task types, plus the Prime lane with 4K HDR. Billed per second by resolution.',
      icon: '/tools-logo/HappyWan.png',
      rating: 4.6,
      usageCount: 0
    },
    {
      id: 35,
      name: 'SeedAudio',
      type: 'audio',
      description: 'ByteDance Seed Audio 1.5: text-to-audio with voice references, video scoring, 30-language dubbing and stem separation. Billed per second.',
      icon: '/tools-logo/Seed.png',
      rating: 4.7,
      usageCount: 0
    }
  ]

  const allTools = computed(() =>
    midjourneyEnabled ? allToolsList : allToolsList.filter((t) => t.name !== 'Midjourney')
  )

  // 当前显示的历史记录（来自 API）；useState 保证切换 tab 后仍显示已加载列表，无需重复请求
  const usageHistory = useState('home-history-list', () => [])

  // 状态机：上次成功加载 list 的时间戳，10 分钟内仅「刷新」「加载更多」会再次请求（useState 保证跨页面/remount 唯一）
  const lastHistoryLoadAt = useState('home-history-last-load-at', () => 0)
  const HISTORY_COOLDOWN_MS = 10 * 60 * 1000

  const { formatRelativeTime } = useDateFormat()

  // model -> 路由（History 详情用；多 Tab 工具按 model 区分到对应 Tab 路由）
  const modelToPath = {
    // Midjourney（二级路由）
    midjourney_imagine: '/home/midjourney/imagine',
    midjourney_upscale: '/home/midjourney/upscale',
    midjourney_vary: '/home/midjourney/vary',
    // Nano Banana（三级路由）
    'nano-banana': '/home/nano-banana/generate',
    'nano-banana-edit': '/home/nano-banana/edit',
    'nano-banana-pro': '/home/nano-banana/pro-generate',
    'nano-banana-2': '/home/nano-banana/nano-banana-2',
    'nano-banana-2-lite': '/home/nano-banana/nano-banana-2-lite',
    'nano-banana-2-1': '/home/nano-banana/nano-banana-2-1',
    'nano-banana-3': '/home/nano-banana/nano-banana-3',
    'nano-banana-3-layer-decomposition': '/home/nano-banana/nano-banana-3-layer-decomposition',
    'nano-banana-3-segment': '/home/nano-banana/nano-banana-3-segment',
    'nano-banana-3-upscale': '/home/nano-banana/nano-banana-3-upscale',
    // Suno（三级路由）
    suno_generate: '/home/suno/generate',
    suno_extend: '/home/suno/extend',
    suno_upload_cover: '/home/suno/upload-cover',
    suno_upload_extend: '/home/suno/upload-extend',
    suno_add_instrumental: '/home/suno/add-instrumental',
    suno_add_vocals: '/home/suno/add-vocals',
    // Runway（三级路由）
    runway_generate: '/home/runway/generate',
    runway_extend: '/home/runway/extend',
    runway_aleph: '/home/runway/aleph',
    // Veo3（三级路由）
    veo3: '/home/veo3/text-to-video',
    veo3_fast: '/home/veo3/text-to-video',
    veo3_lite: '/home/veo3/text-to-video',
    text_2_video: '/home/veo3/text-to-video',
    first_and_last_frames_2_video: '/home/veo3/first-and-last-to-video',
    reference_2_video: '/home/veo3/reference-to-video',
    veo3_extend: '/home/veo3/extend',
    video_extend: '/home/veo3/extend',
    // Sora（二级路由，model 与定价 key 对应）
    'sora-2-text-to-video': '/home/sora/text-to-video',
    'sora-2-image-to-video': '/home/sora/image-to-video',
    'sora-2-pro-text-to-video': '/home/sora/pro-text-to-video',
    'sora-2-pro-image-to-video': '/home/sora/pro-image-to-video',
    'sora-watermark-remover': '/home/sora/watermark-remover',
    'sora-2-pro-storyboard': '/home/sora/pro-storyboard',
    // Hailuo（二级路由）
    '2-3-image-to-video-pro': '/home/hailuo/image-to-video-pro',
    '2-3-image-to-video-standard': '/home/hailuo/image-to-video-standard',
    // Flux 2（二级路由）
    'flux-2-text-to-image': '/home/flux-kontext/flux-2-text-to-image',
    'flux-2-image-to-image': '/home/flux-kontext/flux-2-image-to-image',
    'flux-2-pro-text-to-image': '/home/flux-kontext/flux-2-pro-text-to-image',
    'flux-2-pro-image-to-image': '/home/flux-kontext/flux-2-pro-image-to-image',
    // Flux 3 Klein（二级路由）
    'flux-3-klein-text-to-image': '/home/flux-kontext/flux-3-klein-text-to-image',
    'flux-3-klein-edit-image': '/home/flux-kontext/flux-3-klein-edit-image',
    'imagen4-generate': '/home/imagen4/imagen4-generate',
    'imagen4-fast': '/home/imagen4/imagen4-fast',
    'imagen4-ultra': '/home/imagen4/imagen4-ultra',
    'seedance-1.5-pro': '/home/seedance/v1-5-pro',
    'v2-5-turbo-image-to-video-pro': '/home/kling/v2-5-turbo-image-to-video-pro',
    'v2-5-turbo-text-to-video-pro': '/home/kling/v2-5-turbo-text-to-video-pro',
    'v3-turbo-text-to-video': '/home/kling/v3-turbo-text-to-video',
    'v3-turbo-image-to-video': '/home/kling/v3-turbo-image-to-video',
    '2-6-text-to-video': '/home/kling/v2-6-text-to-video',
    '2-6-image-to-video': '/home/kling/v2-6-image-to-video',
    '2-6-motion-control': '/home/kling/v2-6-motion-control',
    '3-0-motion-control': '/home/kling/v3-0-motion-control',
    'ai-avatar-standard': '/home/kling/ai-avatar-standard',
    'ai-avatar-pro': '/home/kling/ai-avatar-pro',
    '3-0-video': '/home/kling/v3-0-video',
    '3-0-omni-text-to-video': '/home/kling/3-0-omni-text-to-video',
    '3-0-omni-image-to-video': '/home/kling/3-0-omni-image-to-video',
    '3-0-omni-reference-to-video': '/home/kling/3-0-omni-reference-to-video',
    '3-0-omni-transformation': '/home/kling/3-0-omni-transformation',
    '4-0-flash-keyframe-to-video': '/home/kling/4-0-flash-keyframe-to-video',
    '4-0-flash-reference-to-video': '/home/kling/4-0-flash-reference-to-video',
    '4-0-keyframe-to-video': '/home/kling/4-0-keyframe-to-video',
    '4-0-reference-to-video': '/home/kling/4-0-reference-to-video',
    // ElevenLabs（三级路由）
    elevenlabs_text_to_speech_multilingual: '/home/elevenlabs/multilingual-v2',
    elevenlabs_text_to_speech_turbo: '/home/elevenlabs/turbo-2-5',
    elevenlabs_speech_to_text: '/home/elevenlabs/speech-to-text',
    elevenlabs_sound_effect: '/home/elevenlabs/sound-effect-v2',
    elevenlabs_audio_isolation: '/home/elevenlabs/audio-isolation',
    'grok-imagine-text-to-image': '/home/grok/text-to-image',
    'grok-imagine-image-to-image': '/home/grok/image-to-image',
    'grok-imagine-image-2-0-text-to-image': '/home/grok/image-2-0-text-to-image',
    'grok-imagine-image-2-0-image-edit': '/home/grok/image-2-0-image-edit',
    'grok-imagine-image-2-0-segment-edit': '/home/grok/image-2-0-segment-edit',
    'grok-imagine-text-to-video': '/home/grok/text-to-video',
    'grok-imagine-image-to-video': '/home/grok/image-to-video',
    'grok-imagine-video-1-5-preview': '/home/grok/video-1-5-preview',
    'grok-imagine-upscale': '/home/grok/upscale',
    'grok-imagine-extend': '/home/grok/extend',
    // Seedream（与 PRICING / 后端 model 一致）
    'seedream-5-lite-text-to-image': '/home/seedream/5-lite-text-to-image',
    'seedream-5-lite-image-to-image': '/home/seedream/5-lite-image-to-image',
    'seedream-5-pro-text-to-image': '/home/seedream/5-pro-text-to-image',
    'seedream-5-pro-image-to-image': '/home/seedream/5-pro-image-to-image',
    'seedream-5-pro-layer-decomposition': '/home/seedream/5-pro-layer-decomposition',
    'seedream-5-flash-text-to-image': '/home/seedream/5-flash-text-to-image',
    'seedream-5-flash-image-to-image': '/home/seedream/5-flash-image-to-image',
    'seedream-5-flash-layer-decomposition': '/home/seedream/5-flash-layer-decomposition',
    'seedream-5-5-text-to-image': '/home/seedream/5-5-text-to-image',
    'seedream-5-5-image-to-image': '/home/seedream/5-5-image-to-image',
    'seedream-5-5-layer-decomposition': '/home/seedream/5-5-layer-decomposition',
    // Kling：定价与 KlingTool 使用 kling- 前缀，与上表短 key 并存
    'kling-v2-5-turbo-image-to-video-pro': '/home/kling/v2-5-turbo-image-to-video-pro',
    'kling-v2-5-turbo-text-to-video-pro': '/home/kling/v2-5-turbo-text-to-video-pro',
    'kling-v3-turbo-text-to-video': '/home/kling/v3-turbo-text-to-video',
    'kling-v3-turbo-image-to-video': '/home/kling/v3-turbo-image-to-video',
    'kling-2.6-text-to-video': '/home/kling/v2-6-text-to-video',
    'kling-2.6-image-to-video': '/home/kling/v2-6-image-to-video',
    'kling-2.6-motion-control': '/home/kling/v2-6-motion-control',
    'kling-3.0-motion-control': '/home/kling/v3-0-motion-control',
    'kling-ai-avatar-standard': '/home/kling/ai-avatar-standard',
    'kling-ai-avatar-pro': '/home/kling/ai-avatar-pro',
    'kling-3.0-video': '/home/kling/v3-0-video',
    'kling-3.0-omni-text-to-video': '/home/kling/3-0-omni-text-to-video',
    'kling-3.0-omni-image-to-video': '/home/kling/3-0-omni-image-to-video',
    'kling-3.0-omni-reference-to-video': '/home/kling/3-0-omni-reference-to-video',
    'kling-3.0-omni-transformation': '/home/kling/3-0-omni-transformation',
    'kling-4.0-flash-keyframe-to-video': '/home/kling/4-0-flash-keyframe-to-video',
    'kling-4.0-flash-reference-to-video': '/home/kling/4-0-flash-reference-to-video',
    'kling-4.0-keyframe-to-video': '/home/kling/4-0-keyframe-to-video',
    'kling-4.0-reference-to-video': '/home/kling/4-0-reference-to-video',
    'kling-4-0-image': '/home/kling/4-0-image',
    // Hailuo：接口/历史常用 hailuo- 前缀（旧 key 仍为 2-3-*）
    'hailuo-2-3-image-to-video-pro': '/home/hailuo/image-to-video-pro',
    'hailuo-2-3-image-to-video-standard': '/home/hailuo/image-to-video-standard',
    // HappyHorse
    'happyhorse-text-to-video': '/home/happy-horse/v1-text-to-video',
    'happyhorse-image-to-video': '/home/happy-horse/v1-image-to-video',
    'happyhorse-reference-to-video': '/home/happy-horse/v1-reference-to-video',
    'happyhorse-video-edit': '/home/happy-horse/v1-video-edit',
    'happyhorse-1-1-text-to-video': '/home/happy-horse/v1-1-text-to-video',
    'happyhorse-1-1-image-to-video': '/home/happy-horse/v1-1-image-to-video',
    'happyhorse-1-1-reference-to-video': '/home/happy-horse/v1-1-reference-to-video',
    // Wan
    'wan-2-6-text-to-video': '/home/wan/text-to-video',
    'wan-2-6-image-to-video': '/home/wan/image-to-video',
    'wan-2-6-video-to-video': '/home/wan/video-to-video',
    'wan-2-7-text-to-video': '/home/wan/v2-7-text-to-video',
    'wan-2-7-image-to-video': '/home/wan/v2-7-image-to-video',
    'wan-2-7-video-edit': '/home/wan/v2-7-video-edit',
    'wan-2-7-videoedit': '/home/wan/v2-7-video-edit',
    'wan-2-7-r2v': '/home/wan/v2-7-r2v',
    'wan-3-0-video': '/home/wan/v3-0-video',
    'wan-3-0-video-prime': '/home/wan/v3-0-video-prime',
    'wan-2-7-image': '/home/wan/2-7-image',
    'wan-2-7-image-pro': '/home/wan/2-7-image-pro',
    // Seedance（v1 系列）
    'seedance-v1-lite-text-to-video': '/home/seedance/v1-lite-text-to-video',
    'seedance-v1-lite-image-to-video': '/home/seedance/v1-lite-image-to-video',
    'seedance-v1-pro-text-to-video': '/home/seedance/v1-pro-text-to-video',
    'seedance-v1-pro-image-to-video': '/home/seedance/v1-pro-image-to-video',
    'seedance-v1-pro-fast-image-to-video': '/home/seedance/v1-pro-fast-image-to-video',
    'seedance-2-fast': '/home/seedance/v2-fast',
    'seedance-2': '/home/seedance/v2',
    'seedance-2-mini': '/home/seedance/v2-mini',
    'seedance-2-5': '/home/seedance/v2-5',
    'seedance-2-6': '/home/seedance/v2-6',
    // Qwen
    'qwen-text-to-image': '/home/qwen/text-to-image',
    'qwen-image-to-image': '/home/qwen/image-to-image',
    'qwen-image-edit': '/home/qwen/image-edit',
    'qwen-z-image': '/home/qwen/z-image',
    'qwen2-text-to-image': '/home/qwen/v2-text-to-image',
    'qwen2-image-edit': '/home/qwen/v2-image-edit',
    'qwen2-1-text-to-image': '/home/qwen/v21-text-to-image',
    'qwen2-1-image-to-image': '/home/qwen/v21-image-to-image',
    'qwen3-text-to-image': '/home/qwen/v3-text-to-image',
    'qwen3-image-to-image': '/home/qwen/v3-image-to-image',
    'qwen3-pro-text-to-image': '/home/qwen/v3-pro-text-to-image',
    'qwen3-pro-image-to-image': '/home/qwen/v3-pro-image-to-image',
    // Ideogram
    'ideogram-v3-text-to-image': '/home/ideogram/v3-text-to-image',
    'ideogram-v3-edit': '/home/ideogram/v3-edit',
    'ideogram-v3-remix': '/home/ideogram/v3-remix',
    'ideogram-v3-reframe': '/home/ideogram/v3-reframe',
    'ideogram-character': '/home/ideogram/character',
    'ideogram-character-edit': '/home/ideogram/character-edit',
    'ideogram-character-remix': '/home/ideogram/character-remix',
    // GPT Image
    'gpt-image-1.5-text-to-image': '/home/gpt-image/text-to-image',
    'gpt-image-1.5-image-to-image': '/home/gpt-image/image-to-image',
    'gpt-image-2-text-to-image': '/home/gpt-image/v2-text-to-image',
    'gpt-image-2-image-to-image': '/home/gpt-image/v2-image-to-image',
    'gpt-image-2-5-flare-text-to-image': '/home/gpt-image/v2-5-flare-text-to-image',
    'gpt-image-2-5-flare-image-to-image': '/home/gpt-image/v2-5-flare-image-to-image',
    'gpt-image-2-5-sunburst-text-to-image': '/home/gpt-image/v2-5-sunburst-text-to-image',
    'gpt-image-2-5-sunburst-image-to-image': '/home/gpt-image/v2-5-sunburst-image-to-image',
    // GPT 4o Image（历史 model 字段）
    gpt_4o_image: '/home/gpt-4o-image/generate',
    'gpt-4o-image': '/home/gpt-4o-image/generate',
    // Flux Kontext Pro/Max（定价下划线 key，与 flux-2 并列）
    flux_kontext_pro: '/home/flux-kontext/generate',
    flux_kontext_max: '/home/flux-kontext/generate',
    'flux-kontext-pro': '/home/flux-kontext/generate',
    'flux-kontext-max': '/home/flux-kontext/generate',
    // Midjourney：PRICING 有独立 modelKey，前端仅 imagine/upscale/vary 三页，其余落到 imagine
    midjourney_blend: '/home/midjourney/imagine',
    midjourney_describe: '/home/midjourney/imagine',
    midjourney_swapface: '/home/midjourney/imagine',
    // Luma（定价 key 常为大写 Luma，历史转小写）
    luma: '/home/luma/generate',
    // Omnihuman（音频驱动数字人）
    'omnihuman-1-5': '/home/omnihuman/1-5',
    'omnihuman-2-0': '/home/omnihuman/2-0',
    // GeminiOmni（统一入口视频 + 扩展）
    'gemini-omni-flash-1-2': '/home/gemini-omni/1-2',
    'gemini-omni-flash-1-2-extend': '/home/gemini-omni/extend',
    // Vidu（Q4 图生视频 / 参考生视频）
    'vidu-q4-image-to-video': '/home/vidu/q4-image-to-video',
    'vidu-q4-reference-to-video': '/home/vidu/q4-reference-to-video',
    // PixVerse（V6 / V6 Max 视频家族）
    'pixverse-v6-text-to-video': '/home/pixverse/v6-text-to-video',
    'pixverse-v6-image-to-video': '/home/pixverse/v6-image-to-video',
    'pixverse-v6-transition': '/home/pixverse/v6-transition',
    'pixverse-v6-extend': '/home/pixverse/v6-extend',
    'pixverse-v6-reference-to-video': '/home/pixverse/v6-reference-to-video',
    'pixverse-v6-max-text-to-video': '/home/pixverse/v6-max-text-to-video',
    'pixverse-v6-max-image-to-video': '/home/pixverse/v6-max-image-to-video',
    // HappyWan（统一入口视频 / 高速版）
    'happywan-video': '/home/happywan/video',
    'happywan-video-prime': '/home/happywan/video-prime',
    // SeedAudio（Seed Audio 1.5 音频家族）
    'seed-audio-1-5-text-to-audio': '/home/seed-audio/text-to-audio',
    'seed-audio-1-5-video-to-audio': '/home/seed-audio/video-to-audio',
    'seed-audio-1-5-video-dubbing': '/home/seed-audio/video-dubbing',
    'seed-audio-1-5-audio-separation': '/home/seed-audio/audio-separation'
  }

  // 分类 -> 路由前缀（用于防止异常 model 导致串路由）
  const categoryRoutePrefix = {
    'GPT': '/home/gpt',
    'DeepSeek': '/home/deepseek',
    'Deepseek': '/home/deepseek',
    'Claude': '/home/claude',
    'Gemini': '/home/gemini',
    'Grok Chat': '/home/grok-chat',
    'Kimi': '/home/kimi',
    'Veo3': '/home/veo3',
    'Runway': '/home/runway',
    'Luma': '/home/luma',
    'Midjourney': '/home/midjourney',
    'GPT 4o Image': '/home/gpt-4o-image',
    'GPT Image': '/home/gpt-image',
    'Ideogram': '/home/ideogram',
    'Flux Kontext': '/home/flux-kontext',
    'Nano Banana': '/home/nano-banana',
    'Suno': '/home/suno',
    'Elevenlabs': '/home/elevenlabs',
    'ElevenLabs': '/home/elevenlabs',
    'Sora': '/home/sora',
    'Wan': '/home/wan',
    'Wan Image': '/home/wan',
    'Seedance': '/home/seedance',
    'Hailuo': '/home/hailuo',
    'HappyHorse': '/home/happy-horse',
    'Happy Horse': '/home/happy-horse',
    'Kling': '/home/kling',
    'Seedream': '/home/seedream',
    'Qwen': '/home/qwen',
    'Imagen4': '/home/imagen4',
    'Grok': '/home/grok',
    'Omnihuman': '/home/omnihuman',
    'GeminiOmni': '/home/gemini-omni',
    'Vidu': '/home/vidu',
    'PixVerse': '/home/pixverse',
    'HappyWan': '/home/happywan',
    'SeedAudio': '/home/seed-audio'
  }

  // 根据 category/model 取路由（历史项点击跳转；无 recordId 时只跳工具页）
  const getHistoryItemRoute = (record) => {
    const category = (record.category || record.toolName || '').trim()
    const categoryLower = category.toLowerCase()
    const model = (record.model || '').trim().toLowerCase()
    let path = model && modelToPath[model]
      ? modelToPath[model]
      : (categoryToRoute[category] || categoryToRoute[record.model] || null)

    // 优先保证 ElevenLabs 分类不会被其它模型前缀误导（例如后端返回了异常 model）
    if (categoryLower === 'elevenlabs') {
      if (!model.startsWith('elevenlabs_')) {
        path = '/home/elevenlabs/multilingual-v2'
      }
    }

    if (!path) {
      if (model.startsWith('midjourney_')) path = '/home/midjourney/imagine'
      else if (model.startsWith('elevenlabs_')) path = '/home/elevenlabs/multilingual-v2'
      else if (model.startsWith('veo3') || model.includes('_2_video') || model === 'video_extend') path = '/home/veo3/text-to-video'
      else if (model.startsWith('sora')) path = '/home/sora/text-to-video'
      else path = categoryToRoute[category] || null
    }

    // 通用防串：如果模型映射出来的 path 与分类前缀不一致，则回退分类默认路由
    const expectedPrefix = categoryRoutePrefix[category]
    if (path && expectedPrefix && !path.startsWith(expectedPrefix)) {
      path = categoryToRoute[category] || path
    }

    if (!path) return null
    if (!midjourneyEnabled && path.startsWith('/home/midjourney')) {
      path = '/home'
    }
    const recordId = record.recordId || (typeof record.id === 'string' ? record.id : null)
    if (!recordId) return path
    return `${path}?record-id=${encodeURIComponent(recordId)}`
  }

  const navigateToHistoryItem = (record) => {
    const path = getHistoryItemRoute(record)
    if (path) router.push(path)
  }

  const getToolCount = (type) => {
    if (type === 'all') {
      return allTools.value.length
    }
    return allTools.value.filter(tool => tool.type === type).length
  }

  const getCurrentTools = () => {
    const selectedNav = navItems.value.find(nav => nav.id === selectedCategory.value)
    if (!selectedNav) return []
    
    if (selectedNav.type === 'all') {
      return allTools.value
    }
    
    return allTools.value.filter(tool => tool.type === selectedNav.type)
  }

  const getSelectedToolInfo = () => {
    const tool = allTools.value.find(t => t.id === selectedTool.value)
    return tool || allTools.value[0]
  }

  const selectCategory = async (categoryId) => {
    selectedCategory.value = categoryId
    const tools = getCurrentTools()
    const selectedNav = navItems.value.find(nav => nav.id === categoryId)
    if (!selectedNav) return

    const defaultToolByCategory = {
      chat: 'GPT',
      image: 'GPT 4o Image',
      audio: 'Suno',
      video: 'Veo3'
    }

    const defaultToolName = defaultToolByCategory[selectedNav.type]
    const defaultTool = defaultToolName ? allTools.value.find(t => t.name === defaultToolName) : null
    const targetTool = defaultTool || (tools.length > 0 ? tools[0] : null)
    const targetPath = targetTool ? (toolRouteMap[targetTool.routeKey || targetTool.name] || null) : null

    selectedTool.value = targetTool ? targetTool.id : (tools.length > 0 ? tools[0].id : null)

    if (targetPath) {
      try {
        await router.push(targetPath)
      } catch (e) {
        if (e?.name !== 'NavigationDuplicated' && e?.name !== 'NavigationAborted') throw e
      }
    }
  }

  const selectTool = async (toolId) => {
    const tool = allTools.value.find(t => t.id === toolId)
    const routeKey = tool.routeKey || tool.name
    if (!tool || !toolRouteMap[routeKey]) return
    const targetPath = toolRouteMap[routeKey]
    selectedTool.value = toolId
    try {
      await router.push(targetPath)
    } catch (e) {
      if (e?.name !== 'NavigationDuplicated' && e?.name !== 'NavigationAborted') throw e
    }
  }

  // 从 API 加载历史记录（10 条一页）
  const mapHistoryItem = (item) => {
    const category = (item.category || '').trim()
    const type = categoryToType[category] || 'chat'
    const logoUrl = categoryToLogo[category]
    const isCompleted = item.isCompleted != null ? Number(item.isCompleted) : 1
    const status = isCompleted === 1 ? 'completed' : 'in_progress'
    return {
      id: item.recordId,
      recordId: item.recordId,
      category: category,
      model: item.model,
      toolName: category,
      type,
      timestamp: item.gmtCreated,
      description: item.title != null ? String(item.title) : '',
      icon: logoUrl || getToolIcon(type),
      iconIsImage: !!logoUrl,
      isCompleted,
      status
    }
  }

  const loadHistoryData = async (forceReload = false) => {
    if (typeof window === 'undefined') return
    // 未登录不请求历史列表接口
    if (!isAuthenticated.value) return
    // 10 分钟内：仅「刷新」或「加载更多」可请求；首次加载或 tab 切换不再重复请求
    const isFirstPage = currentPage.value === 1
    if (!forceReload && isFirstPage && lastHistoryLoadAt.value > 0 && (Date.now() - lastHistoryLoadAt.value < HISTORY_COOLDOWN_MS)) {
      return
    }
    isLoading.value = true
    try {
      const url = `/api/records/list?page=${currentPage.value}&size=${itemsPerPage}`
      const raw = await get(url)
      // useApi 已将 { errorCode, data } 解包为 data，这里 raw 可能是数组或对象
      const list = Array.isArray(raw) ? raw : (Array.isArray(raw?.data) ? raw.data : [])
      const mapped = list.map(mapHistoryItem)
      if (isFirstPage) {
        usageHistory.value = mapped
      } else {
        usageHistory.value.push(...mapped)
      }
      historyHasMore.value = list.length >= itemsPerPage
      // 仅在第一页加载或刷新时更新计时，加载更多不重置 10 分钟
      if (isFirstPage) lastHistoryLoadAt.value = Date.now()
    } catch (e) {
      console.error('Load history failed:', e)
      historyHasMore.value = false
    } finally {
      isLoading.value = false
    }
  }

  // 加载更多数据
  const loadMore = async () => {
    if (isLoading.value || !historyHasMore.value) return
    currentPage.value++
    await loadHistoryData()
  }

  // 刷新历史：重置到第一页并强制重新请求（绕过 10 分钟冷却），请求成功后重置计时
  const refreshHistory = async () => {
    // 未登录时不触发请求
    if (!isAuthenticated.value) return
    currentPage.value = 1
    await loadHistoryData(true)
  }

  // 检查是否还有更多数据
  const hasMoreData = computed(() => historyHasMore.value)

  // 同步路由到选中状态（routeToToolMap 单一数据源：constants/routeToToolMap.js）
  const syncRouteToSelection = () => {
    const toolName = routeToToolMap[route.path]
    if (toolName) {
      const tool = allTools.value.find(t => (t.routeKey && t.routeKey === toolName) || t.name === toolName)
      if (tool) {
        selectedTool.value = tool.id
        const toolType = tool.type
        const navItem = navItems.value.find(nav => nav.type === toolType)
        if (navItem) {
          selectedCategory.value = navItem.id
        }
        return true
      }
    }
    return false
  }

  // 获取工具类型标签
  const getTypeLabel = (type) => {
    const labels = {
      chat: 'Chat',
      image: 'Image',
      audio: 'Audio',
      video: 'Video'
    }
    return labels[type] || 'Tool'
  }

  // 获取工具图标
  const getToolIcon = (type) => {
    const icons = {
      chat: 'fas fa-comments',
      image: 'fas fa-image',
      audio: 'fas fa-microphone',
      video: 'fas fa-video'
    }
    return icons[type] || 'fas fa-robot'
  }

  // 添加到history（仅在真正使用工具时调用）
  const addToUsageHistory = (toolName) => {
    const tool = allTools.value.find(t => t.name === toolName)
    if (tool) {
      const logoUrl = categoryToLogo[tool.name] || (typeof tool.icon === 'string' && tool.icon.startsWith('/') ? tool.icon : null)
      const newRecord = {
        id: Date.now(),
        toolName: tool.name,
        type: tool.type,
        timestamp: new Date(),
        duration: '0 minutes',
        status: 'in_progress',
        icon: logoUrl || getToolIcon(tool.type),
        iconIsImage: !!logoUrl,
        description: `${getTypeLabel(tool.type)} processing - Using ${tool.name}`
      }
      
      usageHistory.value.unshift(newRecord)
      
      // 模拟使用完成（3秒后）
      setTimeout(() => {
        const record = usageHistory.value.find(r => r.id === newRecord.id)
        if (record) {
          record.status = 'completed'
          record.duration = '3 minutes'
          record.description = `${getTypeLabel(tool.type)} completed - Used ${tool.name} to process task`
        }
      }, 3000)
      
      // 增加使用次数
      tool.usageCount++
    }
  }

  // 监听路由变化，同步侧边栏导航状态
  watch(() => route.path, (newPath) => {
    // 如果访问的是 /home，默认跳转到 /home/gpt
    if (newPath === '/home') {
      router.replace('/home/gpt/generate')
      return
    }
    syncRouteToSelection()
  }, { immediate: true })

  // 登录后再拉取一次历史列表；登出后清空历史展示
  watch(isAuthenticated, (authed) => {
    if (authed) {
      const inCooldown = lastHistoryLoadAt.value > 0 && (Date.now() - lastHistoryLoadAt.value < HISTORY_COOLDOWN_MS)
      if (!(inCooldown && usageHistory.value.length > 0)) {
        currentPage.value = 1
        loadHistoryData()
      }
    } else {
      usageHistory.value = []
      historyHasMore.value = false
    }
  })

  // 初始化选中的工具 + 仅首次进入 home 时拉取历史（tab 切换不重复请求）
  onMounted(() => {
    if (route.path === '/home') {
      router.replace('/home/gpt/generate')
    } else {
      const hasMatched = syncRouteToSelection()
      if (!hasMatched) {
        const gptTool = allTools.value.find(t => t.name === 'GPT')
        if (gptTool) {
          selectedTool.value = gptTool.id
          selectedCategory.value = navItems.value.find(nav => nav.type === 'chat')?.id || 2
          router.push('/home/gpt/generate')
        } else {
          const tools = getCurrentTools()
          if (tools.length > 0) selectedTool.value = tools[0].id
        }
      }
    }
    // 10 分钟内且已有列表数据时，不再请求（避免「加载更多」后 currentPage=2 导致冷却判断被绕过）
    // 仅登录后拉取历史列表
    if (isAuthenticated.value) {
      const inCooldown = lastHistoryLoadAt.value > 0 && (Date.now() - lastHistoryLoadAt.value < HISTORY_COOLDOWN_MS)
      if (inCooldown && usageHistory.value.length > 0) return
      loadHistoryData()
    } else {
      usageHistory.value = []
      historyHasMore.value = false
    }
  })

  return {
    route,
    selectedCategory,
    selectedTool,
    navItems,
    allTools,
    usageHistory,
    toolRouteMap,
    isLoading,
    hasMoreData,
    formatTime: formatRelativeTime,
    getToolCount,
    getCurrentTools,
    getSelectedToolInfo,
    selectCategory,
    selectTool,
    loadMore,
    refreshHistory,
    addToUsageHistory,
    getHistoryItemRoute,
    navigateToHistoryItem
  }
}


