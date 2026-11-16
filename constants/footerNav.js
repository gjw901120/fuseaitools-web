/**
 * Footer 工具导航列（顺序固定）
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
      { label: 'Nano Banana 2.1', to: '/home/nano-banana/nano-banana-2-1', badge: 'New' },
      { label: 'Wan 2.7', to: '/home/wan/2-7-image' },
      { label: 'GPT Image 2.5', to: '/home/gpt-image/v2-5-flare-text-to-image', badge: 'New' },
      { label: 'Qwen 3', to: '/home/qwen/v3-text-to-image', badge: 'New' },
      { label: 'Flux 3', to: '/home/flux-kontext/flux-3-klein-text-to-image', badge: 'New' },
      { label: 'Ideogram 3', to: '/home/ideogram/v3-text-to-image' },
      { label: 'Imagen4', to: '/home/imagen4/imagen4-generate' },
      { label: 'Grok Image 2', to: '/home/grok/image-2-0-text-to-image' },
    ],
  },
  {
    title: 'AI VIDEO',
    links: [
      { label: 'HappyHorse 1.1', to: '/home/happy-horse/v1-1-text-to-video', badge: 'New' },
      { label: 'Seedance 2.5', to: '/home/seedance/v2-5', badge: 'New' },
      { label: 'Sora 2', to: '/home/sora/text-to-video' },
      { label: 'Veo 3.1', to: '/home/veo3/text-to-video' },
      { label: 'Wan 3.0', to: '/home/wan/v3-0-video', badge: 'New' },
      { label: 'Kling v4', to: '/home/kling/4-0-flash-keyframe-to-video', badge: 'New' },
      { label: 'PixVerse', to: '/home/pixverse/v6-text-to-video', badge: 'New' },
      { label: 'Vidu', to: '/home/vidu/q4-image-to-video', badge: 'New' },
      { label: 'Gemini Omni', to: '/home/gemini-omni/1-2', badge: 'New' },
      { label: 'Hailuo', to: '/home/hailuo/image-to-video-pro' },
      { label: 'Runway', to: '/home/runway/generate' },
      { label: 'Grok Video 1.5', to: '/home/grok/video-1-5-preview' },
      { label: 'Luma', to: '/home/luma/generate' },
    ],
  },
  {
    title: 'AI AUDIO',
    links: [
      { label: 'Suno', to: '/home/suno/generate' },
      { label: 'ElevenLabs', to: '/home/elevenlabs/multilingual-v2' },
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
