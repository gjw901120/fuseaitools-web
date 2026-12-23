/**
 * Footer 工具导航列（顺序固定）
 * 排序约定：每列「New 标识项置首」，其余按最新大版本在前、同家族条目相邻（如 Nano Banana / Kling / Wan）。
 * New 口径：近 4–6 周内新增的模型/最新版本 —— Seedream 5.5（加 3K）、Nano Banana 3、Kling 4.0 Image、
 * HappyWan、Seed Audio 1.5，及视频主力的最新代 Seedance 2.6 / HappyHorse 1.1 / Wan 3.0；
 * 更早批次（GPT Image 2.5 / Qwen 3 / Flux 3 / Kling 4.0 / PixVerse / Vidu / Gemini Omni）不带 New，保持标识稀缺可信。
 */
export const footerNavColumns = [
  {
    title: 'AI CHAT',
    links: [
      { label: 'GPT', to: '/home/gpt/generate' },
      { label: 'Claude', to: '/home/claude/generate' },
      { label: 'Gemini', to: '/home/gemini/generate' },
      { label: 'DeepSeek', to: '/home/deepseek/generate' },
      { label: 'Grok Chat', to: '/home/grok-chat/generate' },
      { label: 'Kimi', to: '/home/kimi/generate' },
    ],
  },
  {
    title: 'AI IMAGE',
    links: [
      { label: 'Seedream 5.5', to: '/home/seedream/5-5-text-to-image', badge: 'New' },
      { label: 'Nano Banana 3', to: '/home/nano-banana/nano-banana-3', badge: 'New' },
      { label: 'Kling 4.0 Image', to: '/home/kling/4-0-image', badge: 'New' },
      { label: 'GPT Image 2.5', to: '/home/gpt-image/v2-5-flare-text-to-image' },
      { label: 'Flux 3', to: '/home/flux-kontext/flux-3-klein-text-to-image' },
      { label: 'Qwen 3', to: '/home/qwen/v3-text-to-image' },
      { label: 'Wan 2.7', to: '/home/wan/2-7-image' },
      { label: 'Grok Image 2', to: '/home/grok/image-2-0-text-to-image' },
      { label: 'Nano Banana 2.1', to: '/home/nano-banana/nano-banana-2-1' },
      { label: 'Ideogram 3', to: '/home/ideogram/v3-text-to-image' },
      { label: 'Imagen4', to: '/home/imagen4/imagen4-generate' },
    ],
  },
  {
    title: 'AI VIDEO',
    links: [
      { label: 'HappyWan', to: '/home/happywan/video', badge: 'New' },
      { label: 'Wan 3.0', to: '/home/wan/v3-0-video', badge: 'New' },
      { label: 'Seedance 2.6', to: '/home/seedance/v2-6', badge: 'New' },
      { label: 'HappyHorse 1.1', to: '/home/happy-horse/v1-1-text-to-video', badge: 'New' },
      { label: 'PixVerse', to: '/home/pixverse/v6-text-to-video' },
      { label: 'Gemini Omni', to: '/home/gemini-omni/1-2' },
      { label: 'Vidu', to: '/home/vidu/q4-image-to-video' },
      { label: 'Kling 4.0', to: '/home/kling/4-0-keyframe-to-video' },
      { label: 'Sora 2', to: '/home/sora/text-to-video' },
      { label: 'Veo 3.1', to: '/home/veo3/text-to-video' },
      { label: 'Grok Video 1.5', to: '/home/grok/video-1-5-preview' },
      { label: 'Hailuo', to: '/home/hailuo/image-to-video-pro' },
      { label: 'Runway', to: '/home/runway/generate' },
      { label: 'Luma', to: '/home/luma/generate' },
    ],
  },
  {
    title: 'AI AUDIO',
    links: [
      { label: 'Seed Audio 1.5', to: '/home/seed-audio/text-to-audio', badge: 'New' },
      { label: 'ElevenLabs', to: '/home/elevenlabs/multilingual-v2' },
      { label: 'Suno', to: '/home/suno/generate' },
    ],
  },
]

export const footerBrand = {
  description:
    'The all-in-one AI platform for stunning chat, image, video, and music creation.',
  descriptionSecondary:
    'Your intelligent AI assistant for work, learning, and creativity. Powered by advanced artificial intelligence technology.',
  email: 'support@fuseaitools.com',
}
