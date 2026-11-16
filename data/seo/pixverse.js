/**
 * PixVerse SEO 内容数据（V6 文/图/首尾帧/延长/参考融合 + V6 Max 文/图）
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：PixverseSeoContent.vue）
 */
export default {
  component: 'PixverseSeoContent',
  rootId: 'pixverse-section',
  rootClass: 'pixverse-seo',
  meta: {
    name: 'PixVerse V6 Video on FuseAITools',
    category: 'MultimediaApplication',
    description: 'PixVerse V6 video on FuseAITools—seven workflows: text-to-video, image-to-video, first/last-frame transition, extend, multi-reference fusion, plus V6 Max text and image. 360p–1080p, 1–15s, optional synced audio, billed per second by quality and audio.'
  },
  badge: '🎬 PixVerse · V6 AI Video · Per-second × Quality × Audio',
  introByPath: {
    '/home/pixverse/v6-text-to-video': {
      title: '✍️ PixVerse V6 Text to Video',
      lead: 'Turn a <strong>prompt (3–5000 chars)</strong> into video with one of <strong>8 aspect ratios</strong> (16:9, 4:3, 1:1, 3:4, 9:16, 2:3, 3:2, 21:9), <strong>quality 360p–1080p</strong>, <strong>duration 1–15s</strong>, an optional <strong>synchronized-audio</strong> toggle, a <strong>multi-clip</strong> switch and a <strong>seed</strong>. Credits bill <strong>per second × quality × audio</strong>.'
    },
    '/home/pixverse/v6-image-to-video': {
      title: '🖼️ PixVerse V6 Image to Video',
      lead: 'Animate <strong>1–2 images</strong> (the first is the opening frame; more are used with an optional effect <strong>template ID</strong>) driven by a <strong>prompt (3–5000 chars)</strong>. Set <strong>quality 360p–1080p</strong>, <strong>duration 1–15s</strong>, the <strong>audio</strong> and <strong>multi-clip</strong> toggles and a <strong>seed</strong>. Credits bill <strong>per second × quality × audio</strong>.'
    },
    '/home/pixverse/v6-transition': {
      title: '🎞️ PixVerse V6 Transition',
      lead: 'Keyframe a smooth move between a required <strong>first-frame image</strong> and <strong>last-frame image</strong>, guided by a <strong>prompt (3–5000 chars)</strong>. Choose <strong>quality 360p–1080p</strong>, <strong>duration 1–15s</strong>, the <strong>audio</strong> toggle and a <strong>seed</strong>. Credits bill <strong>per second × quality × audio</strong>.'
    },
    '/home/pixverse/v6-extend': {
      title: '⏩ PixVerse V6 Extend',
      lead: 'Continue any successful PixVerse V6 task by its <strong>task ID</strong>. Add a <strong>prompt (3–5000 chars)</strong>, pick <strong>quality 360p–1080p</strong>, a <strong>1–15s</strong> extension and the <strong>audio</strong> toggle, and set a <strong>seed</strong> (required). Credits bill <strong>per second × quality × audio</strong>.'
    },
    '/home/pixverse/v6-reference-to-video': {
      title: '🧩 PixVerse V6 Reference to Video',
      lead: 'Fuse <strong>1–7 named reference images</strong>—each tagged <strong>subject</strong> or <strong>background</strong> with a unique <strong>ref name</strong> you cite in the prompt as <strong>@ref_name</strong>. Add an <strong>aspect ratio</strong>, <strong>quality 360p–1080p</strong>, <strong>duration 1–15s</strong>, the <strong>audio</strong> toggle and a <strong>seed</strong>. Credits bill <strong>per second × quality × audio</strong>.'
    },
    '/home/pixverse/v6-max-text-to-video': {
      title: '⭐ PixVerse V6 Max Text to Video',
      lead: 'The Max tier text-to-video: a <strong>prompt (1–5000 chars)</strong>, one of <strong>8 aspect ratios</strong>, <strong>quality 360p–1080p</strong>, <strong>duration 1–15s</strong>, an optional <strong>audio</strong> toggle and a <strong>seed</strong>. Credits bill <strong>per second × quality × audio</strong>.'
    },
    '/home/pixverse/v6-max-image-to-video': {
      title: '⭐ PixVerse V6 Max Image to Video',
      lead: 'The Max tier image-to-video from <strong>exactly one first-frame image</strong>—output follows that image\'s aspect ratio. Add a <strong>prompt (1–5000 chars)</strong>, <strong>quality 360p–1080p</strong>, <strong>duration 1–15s</strong>, the <strong>audio</strong> toggle and a <strong>seed</strong>. Credits bill <strong>per second × quality × audio</strong>.'
    }
  },
  definitionByPath: {
    '/home/pixverse/v6-text-to-video': {
      title: 'What is PixVerse V6 Text to Video?',
      body: '<strong>PixVerse V6 Text to Video</strong> (<code>pixverse-v6-text-to-video</code>) generates video from a text prompt across 8 aspect ratios at 360p/540p/720p/1080p, 1–15 seconds, with optional synchronized audio, a multi-clip switch and an optional seed. Pricing is per second multiplied by quality and the with/without-audio scene.'
    },
    '/home/pixverse/v6-image-to-video': {
      title: 'What is PixVerse V6 Image to Video?',
      body: '<strong>PixVerse V6 Image to Video</strong> (<code>pixverse-v6-image-to-video</code>) animates 1–2 images (the first is the opening frame) into video. An optional <strong>template ID</strong> applies a fixed-length effect—when set the vendor fixes duration, but it is still sent for pricing. Quality 360p–1080p, 1–15s, optional audio, multi-clip and seed.'
    },
    '/home/pixverse/v6-transition': {
      title: 'What is PixVerse V6 Transition?',
      body: '<strong>PixVerse V6 Transition</strong> (<code>pixverse-v6-transition</code>) creates a video that moves between a required first-frame image and a required last-frame image, guided by a prompt. Quality 360p–1080p, duration 1–15s, optional synced audio and an optional seed.'
    },
    '/home/pixverse/v6-extend': {
      title: 'What is PixVerse V6 Extend?',
      body: '<strong>PixVerse V6 Extend</strong> (<code>pixverse-v6-extend</code>) continues a completed PixVerse V6 task you select by its task ID. You add a prompt, choose the output quality directly, set a 1–15s extension and a required seed, with an optional audio toggle.'
    },
    '/home/pixverse/v6-reference-to-video': {
      title: 'What is PixVerse V6 Reference to Video?',
      body: '<strong>PixVerse V6 Reference to Video</strong> (<code>pixverse-v6-reference-to-video</code>) fuses 1–7 reference images—each with a URL, a subject/background type and a unique ref name—into one scene. The prompt cites them via <strong>@ref_name</strong>. Aspect ratio, 360p–1080p quality, 1–15s, optional audio and seed.'
    },
    '/home/pixverse/v6-max-text-to-video': {
      title: 'What is PixVerse V6 Max Text to Video?',
      body: '<strong>PixVerse V6 Max Text to Video</strong> (<code>pixverse-v6-max-text-to-video</code>) is the Max-tier generator from a prompt (1–5000 chars) across 8 aspect ratios at 360p–1080p, 1–15 seconds, with optional synced audio and an optional seed.'
    },
    '/home/pixverse/v6-max-image-to-video': {
      title: 'What is PixVerse V6 Max Image to Video?',
      body: '<strong>PixVerse V6 Max Image to Video</strong> (<code>pixverse-v6-max-image-to-video</code>) is the Max-tier image generator from exactly one first-frame image. It sends no aspect ratio—the output follows the image. Prompt 1–5000 chars, 360p–1080p quality, 1–15s, optional audio and seed.'
    }
  },
  faqByPath: {
    '/home/pixverse/v6-text-to-video': [
      { question: 'How is PixVerse V6 Text to Video priced?', answer: '<strong>Per second × quality × audio</strong>: one second at the chosen quality and with/without-audio scene is multiplied by the 1–15s duration. The estimate shows on the Generate button.' },
      { question: 'What does the multi-clip switch do?', answer: 'It asks the model to generate a <strong>multi-clip (longer, multi-segment)</strong> video. It does not change the per-second price.' }
    ],
    '/home/pixverse/v6-image-to-video': [
      { question: 'How many images can I upload?', answer: 'Between <strong>1 and 2</strong>. Without a template the first image is the opening frame; with an effect <strong>template ID</strong> the required count (1 or 2) follows the template\'s effect type.' },
      { question: 'What happens to duration when I set a template?', answer: 'The vendor fixes the clip length from the template and does not forward your duration, but the field is still required and used for pricing, so keep it set to the expected length.' }
    ],
    '/home/pixverse/v6-transition': [
      { question: 'Are both frames required?', answer: 'Yes—V6 Transition needs a <strong>first-frame image</strong> and a <strong>last-frame image</strong> (JPG/JPEG/PNG/WebP ≤20MB each). The video morphs between them under your prompt.' }
    ],
    '/home/pixverse/v6-extend': [
      { question: 'Which tasks can I extend?', answer: 'Any <strong>successful, non-deleted PixVerse V6 task</strong> of your own shown in the task dropdown. You pick its <strong>task ID</strong>, then set the new quality directly.' },
      { question: 'Is the seed required?', answer: 'Yes—the vendor requires a <strong>seed (0–2147483647)</strong> for extend, so set one before generating.' }
    ],
    '/home/pixverse/v6-reference-to-video': [
      { question: 'How do I address a specific reference?', answer: 'Give each reference a unique <strong>ref name</strong>, then cite it in the prompt as <strong>@ref_name</strong>—e.g. "the man in @hero walks past @street". Tag each as <strong>subject</strong> or <strong>background</strong>.' },
      { question: 'How many references are allowed?', answer: 'Between <strong>1 and 7</strong> reference images per generation.' }
    ],
    '/home/pixverse/v6-max-text-to-video': [
      { question: 'How is V6 Max different from V6?', answer: 'V6 Max is the higher tier. Its text-to-video takes a prompt of <strong>1–5000 chars</strong> (V6 requires 3–5000) and does not expose the multi-clip switch; quality, duration, aspect ratios and per-second pricing work the same.' }
    ],
    '/home/pixverse/v6-max-image-to-video': [
      { question: 'Why is only one image allowed?', answer: 'V6 Max Image to Video takes <strong>exactly one</strong> first-frame image and does not send an aspect ratio—the output framing follows that image.' }
    ]
  },
  commonFaq: [
    { question: 'Do I need a local GPU for PixVerse?', answer: 'No—everything runs in the cloud on FuseAITools. Credits are calculated per second of duration multiplied by quality and the with/without-audio scene.' },
    { question: 'How is PixVerse priced on FuseAITools?', answer: '<strong>Per second × quality × audio</strong>: the credits for one second at the chosen quality and audio scene are multiplied by the duration. The total shows on the Generate button. See <a href="/pricing" class="seo-pricing-link">pricing</a>.' },
    { question: 'What resolutions and durations are available?', answer: 'Quality is <strong>360p, 540p, 720p or 1080p</strong> across the family, with <strong>1–15 second</strong> durations. Text, reference and Max text workflows also offer 8 aspect ratios; image and transition workflows follow the input image.' }
  ],
  sections: [
    { type: 'intro' },
    { type: 'definition' },
    {
      type: 'prose',
      id: 'positioning-heading',
      title: '🎬 PixVerse on FuseAITools',
      html: '<strong>PixVerse</strong> brings the <strong>PixVerse V6</strong> video family to <a href="/" class="seo-inline-link">FuseAITools</a> as seven workflows: <strong>Text to Video</strong>, <strong>Image to Video</strong>, <strong>Transition</strong> (first/last frame), <strong>Extend</strong>, and <strong>Reference to Video</strong> (multi-reference fusion), plus the higher-tier <strong>V6 Max</strong> text and image generators. All share 360p–1080p quality, 1–15 second durations, an optional synchronized-audio toggle and per-second × quality × audio billing. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ PixVerse Core Features',
      items: [
        { icon: '✍️', title: 'Text to Video', description: 'Prompt-driven generation across 8 aspect ratios.' },
        { icon: '🖼️', title: 'Image to Video', description: 'Animate 1–2 frames, optionally with effect templates.' },
        { icon: '🎞️', title: 'Transition', description: 'Morph between a first and last keyframe.' },
        { icon: '⏩', title: 'Extend', description: 'Continue any completed V6 task by its ID.' },
        { icon: '🧩', title: 'Reference Fusion', description: 'Combine up to 7 named references via @ref_name.' },
        { icon: '⭐', title: 'V6 Max Tier', description: 'Higher-tier Max text and image generators.' }
      ]
    },
    {
      type: 'badges',
      id: 'scenarios-heading',
      title: '🎯 Built for These Scenarios',
      items: ['Prompt-to-video drafts', 'Animating a keyframe', 'Start/end transitions', 'Lengthening a finished clip', 'Multi-subject scenes', 'Max-tier quality']
    },
    {
      type: 'table',
      id: 'compare-heading',
      title: '📊 PixVerse V6 vs V6 Max',
      ariaLabel: 'PixVerse V6 vs Max',
      headers: ['Dimension', 'V6 family', 'V6 Max'],
      rows: [
        ['<strong>Workflows</strong>', 'Text / Image / Transition / Extend / Reference', 'Text / Image'],
        ['<strong>Prompt length</strong>', '3–5000 chars', '1–5000 chars'],
        ['<strong>Images</strong>', { html: '1–2 (image); 1–7 named (reference)', colspan: 1 }, { html: 'Exactly 1 (image); none (text)', colspan: 1 }],
        ['<strong>Quality</strong>', '360p / 540p / 720p / 1080p', '360p / 540p / 720p / 1080p'],
        ['<strong>Duration</strong>', '1–15s', '1–15s'],
        ['<strong>Multi-clip</strong>', 'Text & image', { html: 'Not exposed', colspan: 1 }],
        ['<strong>Billing</strong>', { html: 'Per second × quality × audio', colspan: 2 }]
      ],
      note: 'Aspect ratios appear on text, reference and Max-text workflows; image and transition follow the input image.'
    },
    { type: 'faq', id: 'faq-heading', title: '❓ FAQ (PixVerse)' },
    {
      type: 'table',
      id: 'tech-heading',
      title: '⚙️ PixVerse Technical Specs',
      ariaLabel: 'PixVerse capabilities',
      headers: ['Workflow', 'modelKey', 'Required', 'Key controls'],
      rows: [
        ['<strong>V6 Text</strong>', '<code>pixverse-v6-text-to-video</code>', 'prompt (3–5000) + aspectRatio + quality + duration', 'audio, multi-clip, seed 0–2147483647'],
        ['<strong>V6 Image</strong>', '<code>pixverse-v6-image-to-video</code>', 'prompt + imageUrls (1–2) + quality + duration', 'templateId, audio, multi-clip, seed'],
        ['<strong>V6 Transition</strong>', '<code>pixverse-v6-transition</code>', 'prompt + firstFrameImageUrl + lastFrameImageUrl + quality + duration', 'audio, seed'],
        ['<strong>V6 Extend</strong>', '<code>pixverse-v6-extend</code>', 'taskId + prompt + quality + duration + seed', 'audio'],
        ['<strong>V6 Reference</strong>', '<code>pixverse-v6-reference-to-video</code>', 'prompt + imageReferences (1–7) + aspectRatio + quality + duration', 'each ref: imageUrl/type/refName; audio, seed'],
        ['<strong>V6 Max Text</strong>', '<code>pixverse-v6-max-text-to-video</code>', 'prompt (1–5000) + aspectRatio + quality + duration', 'audio, seed'],
        ['<strong>V6 Max Image</strong>', '<code>pixverse-v6-max-image-to-video</code>', 'prompt (1–5000) + imageUrls (exactly 1) + quality + duration', 'audio, seed (no aspectRatio)']
      ],
      note: 'Pricing is <strong>per second of duration × quality × audio scene (with_audio / no_audio)</strong>. Total credits appear on the Generate button.'
    },
    {
      type: 'workflows',
      id: 'workflows-heading',
      title: 'PixVerse — Seven Workflows',
      items: [
        { name: 'PixVerse V6 Text to Video', title: 'V6 Text to Video', description: 'Prompt-to-video across 8 aspect ratios, 360p–1080p, synced audio, multi-clip.', path: '/home/pixverse/v6-text-to-video', icon: 'fas fa-font' },
        { name: 'PixVerse V6 Image to Video', title: 'V6 Image to Video', description: 'Animate 1–2 images with optional effect templates.', path: '/home/pixverse/v6-image-to-video', icon: 'fas fa-image' },
        { name: 'PixVerse V6 Transition', title: 'V6 Transition', description: 'Morph between a first and last keyframe image.', path: '/home/pixverse/v6-transition', icon: 'fas fa-exchange-alt' },
        { name: 'PixVerse V6 Extend', title: 'V6 Extend', description: 'Continue a completed V6 task by its task ID with a required seed.', path: '/home/pixverse/v6-extend', icon: 'fas fa-forward' },
        { name: 'PixVerse V6 Reference to Video', title: 'V6 Reference to Video', description: 'Fuse up to 7 named references cited via @ref_name.', path: '/home/pixverse/v6-reference-to-video', icon: 'fas fa-layer-group' },
        { name: 'PixVerse V6 Max Text to Video', title: 'V6 Max Text', description: 'Max-tier text-to-video, prompt 1–5000.', path: '/home/pixverse/v6-max-text-to-video', icon: 'fas fa-star' },
        { name: 'PixVerse V6 Max Image to Video', title: 'V6 Max Image', description: 'Max-tier image-to-video from exactly one first frame.', path: '/home/pixverse/v6-max-image-to-video', icon: 'fas fa-star' }
      ]
    }
  ],
  tips: [
    { pricing: true, html: '💳 New users get <strong>10 free credits</strong> on sign-up. <a href="/pricing" class="seo-pricing-link">View pricing</a> for subscription discounts and credit top-ups.' },
    { pricing: false, html: '🔗 Generate a shot on <a href="/home/pixverse/v6-text-to-video" class="seo-inline-link">V6 Text to Video</a>, then lengthen it on <a href="/home/pixverse/v6-extend" class="seo-inline-link">V6 Extend</a>, or fuse subjects on <a href="/home/pixverse/v6-reference-to-video" class="seo-inline-link">V6 Reference to Video</a>.' },
    { pricing: false, html: '🎙️ Need a separate voice track? Produce narration with <a href="/home/elevenlabs/multilingual-v2" class="seo-inline-link">ElevenLabs Multilingual V2</a> and layer it in during editing.' }
  ],
  watchPathIncludes: '/home/pixverse/'
}
