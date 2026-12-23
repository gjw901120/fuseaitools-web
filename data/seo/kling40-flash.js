/**
 * Kling 4.0 Flash SEO 内容数据（Keyframe to Video / Reference to Video）
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：Kling40FlashSeoContent.vue）
 */
export default {
  component: 'Kling40FlashSeoContent',
  rootId: 'kling-4-0-flash-section',
  rootClass: 'kling-seo',
  meta: {
    name: 'Kling 4.0 Flash Video on FuseAITools',
    category: 'MultimediaApplication',
    description: 'Kling 4.0 Flash keyframe-to-video and reference-to-video on FuseAITools—3–20s clips at 720p/1080p with prompts up to 8000 characters, per-second billing.'
  },
  badge: '⚡ Kling 4.0 Flash · Keyframe & Reference · 3–20s · 720p/1080p · Per-second',
  introByPath: {
    '/home/kling/4-0-flash-keyframe-to-video': {
      title: '⚡ Kling 4.0 Flash Keyframe to Video',
      lead: 'Write a prompt (up to <strong>8000</strong> characters) and optionally attach a <strong>first-frame image</strong> that you reference as <code>@first_frame</code>. Set <strong>3–20s</strong> duration and <strong>720p / 1080p</strong>. Without a first frame you pick the <strong>aspect ratio</strong> (16:9 / 9:16 / 1:1 / 21:9); with one, the output follows the image. Credits bill <strong>per second</strong> at the selected resolution.'
    },
    '/home/kling/4-0-flash-reference-to-video': {
      title: '🧩 Kling 4.0 Flash Reference to Video',
      lead: 'Reference up to <strong>10 images</strong> (<code>@image_1</code>…), up to <strong>5 videos</strong> (<code>@video_1</code>…) and up to <strong>7 named subjects</strong> (<code>@name</code>) alongside a prompt (up to <strong>8000</strong> characters). Set <strong>3–20s</strong> at <strong>720p / 1080p</strong>. Uploading a reference video switches billing to the <code>with_video</code> rate; otherwise it is <code>no_video</code>.'
    }
  },
  definitionByPath: {
    '/home/kling/4-0-flash-keyframe-to-video': {
      title: 'What is Kling 4.0 Flash Keyframe to Video?',
      body: '<strong>Kling 4.0 Flash Keyframe to Video</strong> (<code>kling-4.0-flash-keyframe-to-video</code>)—a fast keyframe-driven clip generator. An optional first-frame image anchors the opening composition (referenced as <code>@first_frame</code>), with 3–20s duration and 720p/1080p output billed per second.'
    },
    '/home/kling/4-0-flash-reference-to-video': {
      title: 'What is Kling 4.0 Flash Reference to Video?',
      body: '<strong>Kling 4.0 Flash Reference to Video</strong> (<code>kling-4.0-flash-reference-to-video</code>)—steer generation with up to 10 reference images, 5 reference videos and 7 subject assets plus a long prompt. A reference video moves pricing to the <code>with_video</code> scene and can keep its original sound.'
    }
  },
  faqByPath: {
    '/home/kling/4-0-flash-keyframe-to-video': [
      {
        question: 'Is the first-frame image required?',
        answer: 'No—it is optional. When you upload one, it is referenced in the prompt as <code>@first_frame</code> and the clip opens on that composition, so the <strong>aspect ratio follows the image</strong>. Without a first frame, you choose 16:9, 9:16, 1:1 or 21:9.'
      },
      {
        question: 'How long can clips be and how are they billed?',
        answer: 'Each clip runs <strong>3–20 seconds</strong> (default 5s). Pricing is a <strong>per-second rate keyed on resolution</strong> (720p / 1080p) multiplied by the duration, so the total credits show on the Generate button.'
      }
    ],
    '/home/kling/4-0-flash-reference-to-video': [
      {
        question: 'How many reference images and videos can I upload?',
        answer: 'Up to <strong>10 images</strong> (referenced in order as <code>@image_1</code>, <code>@image_2</code>, …) and up to <strong>5 videos</strong> (<code>@video_1</code>, …). You can also attach up to <strong>7 subject elements</strong> (with at most 3 video subjects) and reference them by <code>@name</code>.'
      },
      {
        question: 'How does a reference video change pricing?',
        answer: 'When at least one reference video is present, billing switches to the <code>with_video</code> scene; without any video it uses <code>no_video</code>. Both multiply a per-second rate keyed on resolution. You can also choose to <strong>keep the original sound</strong> of the reference videos.'
      }
    ]
  },
  commonFaq: [
    {
      question: 'Do I need a local GPU for Kling 4.0 Flash?',
      answer: 'No—both workflows run in the cloud on FuseAITools. Credits are calculated per output second at the selected resolution and billing scene.'
    },
    {
      question: 'How is Kling 4.0 Flash priced on FuseAITools?',
      answer: 'Per-second RULE pricing keyed on <strong>resolution</strong> (720p / 1080p). Reference to Video adds a scene dimension—<code>no_video</code> or <code>with_video</code> depending on whether you upload a reference video. Keyframe to Video has no scene dimension. The total shows on the Generate button. See <a href="/pricing" class="seo-pricing-link">pricing</a>.'
    },
    {
      question: 'How is 4.0 Flash different from Kling 3.0 Omni?',
      answer: 'Flash is the fast, long-prompt lane: prompts up to <strong>8000</strong> characters and <strong>3–20s</strong> clips at 720p/1080p, with a simple per-second rate. <a href="/home/kling/3-0-omni-text-to-video" class="seo-inline-link">Kling 3.0 Omni</a> targets premium output with up to 4K, native audio and smart/custom multi-shot.'
    }
  ],
  sections: [
    {
      type: 'intro'
    },
    {
      type: 'definition'
    },
    {
      type: 'prose',
      id: 'positioning-heading',
      title: '⚡ Kling 4.0 Flash on FuseAITools',
      html: '<strong>Kling 4.0 Flash</strong> is the speed-and-length tier of the Kling family on <a href="/" class="seo-inline-link">FuseAITools</a>, offered as two workflows—<strong>Keyframe to Video</strong> and <strong>Reference to Video</strong>. Both accept a prompt up to <strong>8000 characters</strong>, produce <strong>3–20 second</strong> clips at <strong>720p / 1080p</strong>, and bill with a straightforward <strong>per-second rate keyed on resolution</strong>. Keyframe mode animates an optional <code>@first_frame</code> image; Reference mode blends up to 10 images, 5 videos and 7 named subject assets. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Kling 4.0 Flash Core Features',
      items: [
        {
          icon: '⚡',
          title: 'Fast Flash tier',
          description: 'Quick 720p/1080p generation for drafts and volume production.'
        },
        {
          icon: '📝',
          title: '8000-char prompts',
          description: 'Room for detailed, multi-beat descriptions in a single pass.'
        },
        {
          icon: '🎞️',
          title: '3–20s clips',
          description: 'A continuous duration slider from 3 to 20 seconds, billed per second.'
        },
        {
          icon: '🖼️',
          title: 'First-frame anchor',
          description: 'Keyframe mode animates an optional <code>@first_frame</code> still.'
        },
        {
          icon: '🧩',
          title: 'Rich references',
          description: 'Reference mode blends up to 10 images, 5 videos and 7 subject assets.'
        },
        {
          icon: '☁️',
          title: 'Cloud on FuseAITools',
          description: 'Per-second credits shown before you generate.'
        }
      ]
    },
    {
      type: 'badges',
      id: 'scenarios-heading',
      title: '🎯 Built for These Scenarios',
      items: [
        'Long-prompt scenes',
        'First-frame animation',
        'Reference-driven shots',
        'High-volume drafts',
        'Social + product clips'
      ]
    },
    {
      type: 'table',
      id: 'compare-heading',
      title: '📊 Keyframe vs Reference to Video',
      ariaLabel: 'Kling 4.0 Flash two workflows',
      headers: ['Dimension', 'Keyframe to Video', 'Reference to Video'],
      rows: [
        [
          '<strong>Main input</strong>',
          'Prompt + optional first-frame image',
          'Prompt + up to 10 images + up to 5 videos + up to 7 subjects'
        ],
        [
          '<strong>Prompt limit</strong>',
          { html: '8000 characters', colspan: 2 }
        ],
        [
          '<strong>Duration</strong>',
          { html: '3–20 seconds', colspan: 2 }
        ],
        [
          '<strong>Resolution</strong>',
          { html: '720p / 1080p', colspan: 2 }
        ],
        [
          '<strong>Aspect ratio</strong>',
          '16:9 / 9:16 / 1:1 / 21:9 (only without a first frame)',
          'auto / 16:9 / 9:16 / 1:1 / 21:9'
        ],
        [
          '<strong>Billing scene</strong>',
          'None—per-second × resolution',
          '<code>no_video</code> / <code>with_video</code> by reference video'
        ],
        [
          '<strong>Extras</strong>',
          'First frame anchors composition',
          'Keep original sound; named subjects via <code>@name</code>'
        ]
      ],
      note: 'Reference media is addressed positionally: <code>@image_1</code>, <code>@video_1</code> and by subject <code>@name</code> in the prompt.'
    },
    {
      type: 'faq',
      id: 'faq-heading',
      title: '❓ FAQ (Kling 4.0 Flash)'
    },
    {
      type: 'table',
      id: 'tech-heading',
      title: '⚙️ Kling 4.0 Flash Technical Specs',
      ariaLabel: 'Kling 4.0 Flash capabilities',
      headers: ['Workflow', 'modelKey', 'Required', 'Key controls'],
      rows: [
        [
          '<strong>Keyframe to Video</strong>',
          '<code>kling-4.0-flash-keyframe-to-video</code>',
          'Prompt (≤8000)',
          'Optional @first_frame; duration 3–20s; resolution 720p/1080p; aspect 16:9/9:16/1:1/21:9'
        ],
        [
          '<strong>Reference to Video</strong>',
          '<code>kling-4.0-flash-reference-to-video</code>',
          'Prompt (≤8000)',
          '≤10 images + ≤5 videos + ≤7 subjects; resolution 720p/1080p; no_video/with_video pricing'
        ]
      ],
      note: 'Pricing is <strong>per second</strong>, keyed on <strong>resolution</strong> (720p / 1080p). Reference to Video adds a <strong>scene</strong> dimension—<code>no_video</code> or <code>with_video</code> depending on whether a reference video is uploaded. Total credits appear on the Generate button.'
    },
    {
      type: 'workflows',
      id: 'workflows-heading',
      title: 'Kling 4.0 Flash — Two Workflows',
      items: [
        {
          name: 'Kling 4.0 Flash Keyframe to Video',
          title: 'Flash Keyframe',
          description: 'Animate an optional first frame, 3–20s, 720p/1080p.',
          path: '/home/kling/4-0-flash-keyframe-to-video',
          icon: 'fas fa-bolt'
        },
        {
          name: 'Kling 4.0 Flash Reference to Video',
          title: 'Flash Reference',
          description: 'Blend up to 10 images, 5 videos and 7 subjects.',
          path: '/home/kling/4-0-flash-reference-to-video',
          icon: 'fas fa-layer-group'
        }
      ]
    }
  ],
  tips: [
    {
      pricing: true,
      html: '💳 New users get <strong>10 free credits</strong> on sign-up. <a href="/pricing" class="seo-pricing-link">View pricing</a> for subscription discounts and credit top-ups.'
    },
    {
      pricing: false,
      html: '🌐 Want 4K, native audio and smart/custom multi-shot? <a href="/home/kling/3-0-omni-text-to-video" class="seo-inline-link">Kling 3.0 Omni Text to Video</a>, <a href="/home/kling/3-0-omni-image-to-video" class="seo-inline-link">Image</a> / <a href="/home/kling/3-0-omni-reference-to-video" class="seo-inline-link">Reference</a> push fidelity higher—also billed per second.'
    },
    {
      pricing: false,
      html: '🔗 Need the other Flash input? Switch between <a href="/home/kling/4-0-flash-keyframe-to-video" class="seo-inline-link">Keyframe to Video</a> and <a href="/home/kling/4-0-flash-reference-to-video" class="seo-inline-link">Reference to Video</a> from the tabs—both share the 3–20s, 720p/1080p per-second model.'
    },
    {
      pricing: false,
      html: '🎬 Need longer clips or higher fidelity? The full <a href="/home/kling/4-0-keyframe-to-video" class="seo-inline-link">Kling 4.0 Keyframe</a> and <a href="/home/kling/4-0-reference-to-video" class="seo-inline-link">4.0 Reference</a> tiers stretch to 3–30s at 4K with HDR, up to 8 middle keyframes and voice references.'
    }
  ],
  watchPathIncludes: '/home/kling/4-0-flash-'
}
