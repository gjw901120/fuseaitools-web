/**
 * Kling 4.0（正式版）SEO 内容数据（Keyframe to Video / Reference to Video）
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：Kling40SeoContent.vue）
 */
export default {
  component: 'Kling40SeoContent',
  rootId: 'kling-4-0-section',
  rootClass: 'kling-seo',
  meta: {
    name: 'Kling 4.0 Video on FuseAITools',
    category: 'MultimediaApplication',
    description: 'Kling 4.0 keyframe-to-video with first, middle and last frames, and reference-to-video with images, videos, subjects and voices—3–30s up to 4K HDR with per-second billing.'
  },
  badge: '🎬 Kling 4.0 · Keyframe & Reference · 3–30s · up to 4K HDR · Per-second',
  introByPath: {
    '/home/kling/4-0-keyframe-to-video': {
      title: '🎬 Kling 4.0 Keyframe to Video',
      lead: 'Anchor the story with a <strong>first frame</strong>, up to <strong>8 middle keyframes</strong> and a <strong>last frame</strong>—referenced in the prompt as <code>@first_frame</code>, <code>@keyframe_1…N</code> and <code>@last_frame</code>. Write up to <strong>8000</strong> characters, pick <strong>3–30s</strong> at <strong>720p / 1080p / 4K</strong>, and switch <strong>SDR or HDR</strong>. Credits bill <strong>per second</strong> at the selected resolution.'
    },
    '/home/kling/4-0-reference-to-video': {
      title: '🧩 Kling 4.0 Reference to Video',
      lead: 'Blend up to <strong>10 images</strong>, <strong>5 videos</strong>, <strong>7 named subjects</strong> and <strong>3 standalone voices</strong> (15 assets total) into a prompt of up to <strong>8000</strong> characters. Generate <strong>3–30s</strong> at up to <strong>4K with HDR</strong>. A reference video moves billing to the <code>with_video</code> rate; otherwise it is <code>no_video</code>.'
    }
  },
  definitionByPath: {
    '/home/kling/4-0-keyframe-to-video': {
      title: 'What is Kling 4.0 Keyframe to Video?',
      body: '<strong>Kling 4.0 Keyframe to Video</strong> (<code>kling-4.0-keyframe-to-video</code>)—the flagship keyframe lane from Kuaishou. Beyond a first and last frame, it accepts up to <strong>8 ordered middle keyframes</strong>, so the clip visibly passes through every still you pin. Output runs 3–30s at 720p/1080p/4K, optionally in HDR, billed per second.'
    },
    '/home/kling/4-0-reference-to-video': {
      title: 'What is Kling 4.0 Reference to Video?',
      body: '<strong>Kling 4.0 Reference to Video</strong> (<code>kling-4.0-reference-to-video</code>)—the fullest reference tier of the Kling family: images, videos, reusable subject elements (each can bind its own voice) and standalone voice references, all addressable in the prompt by <code>@image_N</code>, <code>@video_N</code> or <code>@name</code>. 3–30s, up to 4K HDR, per-second pricing with a <code>with_video</code> scene when reference videos are used.'
    }
  },
  faqByPath: {
    '/home/kling/4-0-keyframe-to-video': [
      {
        question: 'How do middle keyframes work?',
        answer: 'Upload up to <strong>8 images in chronological order</strong> and reference them as <code>@keyframe_1</code>, <code>@keyframe_2</code>, … in the prompt. Together with <code>@first_frame</code> and <code>@last_frame</code> they form a visual waypoint chain—the generated clip moves through each pinned composition instead of only starting from one frame.'
      },
      {
        question: 'When is HDR available and how is it billed?',
        answer: 'HDR (<code>dynamic_range: hdr</code>) is offered at <strong>1080p and 4K only</strong>; at 720p the mode falls back to SDR. Billing stays <strong>per second × resolution</strong>—there is no scene dimension for keyframe mode—and the total appears on the Generate button.'
      },
      {
        question: 'Do the frames have to be in order?',
        answer: 'Yes. The first-frame image opens the clip, middle keyframes are visited in upload order, and the last-frame image closes it. If you set a first frame, the output follows its aspect ratio and the aspect selector no longer applies.'
      }
    ],
    '/home/kling/4-0-reference-to-video': [
      {
        question: 'What reference assets can I combine?',
        answer: 'Up to <strong>10 images</strong> (<code>@image_1</code>…), <strong>5 videos</strong> (<code>@video_1</code>…), <strong>7 subject elements</strong> (≤3 of them video, referenced by <code>@name</code>, each with an optional bound voice) and <strong>3 standalone voices</strong> (<code>@name</code>). The four kinds together must stay within <strong>15 assets</strong>.'
      },
      {
        question: 'How do voices change the output?',
        answer: 'A voice is an audio clip bound to a name. Reference it in the prompt—e.g. "the narrator <code>@voice_a</code> says ..."—and Kling 4.0 drives speech with that timbre. Subject elements can also carry their own bound voice for character-consistent dialogue.'
      },
      {
        question: 'How is it priced?',
        answer: 'A <strong>per-second rate keyed on resolution</strong> (720p / 1080p / 4K) multiplied by the clip length (3–30s), plus a scene switch: <code>with_video</code> when any reference video is uploaded, otherwise <code>no_video</code>. Aspect ratio, HDR and asset counts do not change the rate.'
      }
    ]
  },
  commonFaq: [
    {
      question: 'What is the difference between Kling 4.0 and 4.0 Flash?',
      answer: 'Flash is the speed lane—3–20s at 720p/1080p. Full <strong>Kling 4.0</strong> keeps the same 8000-character prompt style but adds <strong>middle keyframes (≤8) and a last frame</strong>, <strong>3–30s</strong> duration, <strong>4K output</strong>, <strong>HDR</strong> and <strong>voice references</strong>. See <a href="/home/kling/4-0-flash-keyframe-to-video" class="seo-inline-link">4.0 Flash Keyframe</a> and <a href="/home/kling/4-0-flash-reference-to-video" class="seo-inline-link">Reference</a> for the faster tier.'
    },
    {
      question: 'Do I need a local GPU for Kling 4.0?',
      answer: 'No—both workflows run in the cloud on FuseAITools. Credits are calculated per output second at the selected resolution and billing scene, and the total shows before you generate.'
    },
    {
      question: 'Which aspect ratios are supported?',
      answer: 'auto, 16:9, 9:16, 1:1, 21:9, 4:3 and 3:4. In Keyframe mode the selector only applies when no first frame is set; in Reference mode <code>auto</code> follows the dominant reference media, and plain text prompts default to 16:9.'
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
      title: '🎬 Kling 4.0 on FuseAITools',
      html: '<strong>Kling 4.0</strong> is the flagship tier of the Kling family on <a href="/" class="seo-inline-link">FuseAITools</a>, offered as two workflows—<strong>Keyframe to Video</strong> and <strong>Reference to Video</strong>. Both accept prompts up to <strong>8000 characters</strong>, run <strong>3–30 seconds</strong> and render at <strong>720p / 1080p / 4K</strong> with optional <strong>HDR</strong> on a straightforward <strong>per-second rate keyed on resolution</strong>. Keyframe mode chains a first frame, up to 8 ordered middle keyframes and a last frame; Reference mode fuses images, videos, named subject elements and voice clones. Compared with <a href="/home/kling/3-0-omni-text-to-video" class="seo-inline-link">Kling 3.0 Omni</a>, 4.0 trades multi-shot scaffolding for longer clips, waypoint keyframing and audio-personified subjects. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Kling 4.0 Core Features',
      items: [
        {
          icon: '🎯',
          title: 'Keyframe waypoint chain',
          description: 'First frame + up to 8 ordered middle keyframes + last frame, all referenced in the prompt.'
        },
        {
          icon: '🖼️',
          title: 'Up to 4K with HDR',
          description: '720p / 1080p / 4K output; HDR dynamic range at 1080p and 4K.'
        },
        {
          icon: '⏱️',
          title: '3–30s clips',
          description: 'A continuous duration slider from 3 to 30 seconds, billed per second.'
        },
        {
          icon: '📝',
          title: '8000-char prompts',
          description: 'Long, multi-beat descriptions with positional @image_N / @video_N references.'
        },
        {
          icon: '🗣️',
          title: 'Voice references',
          description: 'Bind audio to subject elements or add up to 3 standalone voices referenced by @name.'
        },
        {
          icon: '☁️',
          title: 'Cloud on FuseAITools',
          description: 'Per-second credits shown on the button before you generate.'
        }
      ]
    },
    {
      type: 'badges',
      id: 'scenarios-heading',
      title: '🎯 Built for These Scenarios',
      items: [
        'Storyboard-to-video',
        'Keyframe animation chains',
        'Character-consistent ads',
        'Voice-driven shorts',
        '4K hero shots'
      ]
    },
    {
      type: 'table',
      id: 'compare-heading',
      title: '📊 Keyframe vs Reference to Video',
      ariaLabel: 'Kling 4.0 two workflows',
      headers: ['Dimension', 'Keyframe to Video', 'Reference to Video'],
      rows: [
        [
          '<strong>Main input</strong>',
          'Prompt + first frame + ≤8 middle keyframes + last frame',
          'Prompt + ≤10 images + ≤5 videos + ≤7 subjects + ≤3 voices (≤15 total)'
        ],
        [
          '<strong>Prompt limit</strong>',
          { html: '8000 characters (required)', colspan: 2 }
        ],
        [
          '<strong>Duration</strong>',
          { html: '3–30 seconds (default 5)', colspan: 2 }
        ],
        [
          '<strong>Resolution</strong>',
          { html: '720p / 1080p / 4K, SDR or HDR (HDR at 1080p/4K)', colspan: 2 }
        ],
        [
          '<strong>Aspect ratio</strong>',
          'auto / 16:9 / 9:16 / 1:1 / 21:9 / 4:3 / 3:4—only without a first frame',
          'auto / 16:9 / 9:16 / 1:1 / 21:9 / 4:3 / 3:4 (auto with references, 16:9 without)'
        ],
        [
          '<strong>Billing scene</strong>',
          'None—per-second × resolution',
          '<code>no_video</code> / <code>with_video</code> by reference video'
        ],
        [
          '<strong>Prompt grammar</strong>',
          '<code>@first_frame</code> / <code>@keyframe_N</code> / <code>@last_frame</code>',
          '<code>@image_N</code> / <code>@video_N</code> / <code>@name</code>; keep-original-sound toggle'
        ]
      ],
      note: 'Frame and asset references are positional: uploads map to <code>@keyframe_1…N</code>, <code>@image_1…N</code> and <code>@video_1…N</code> in upload order; subjects and voices are addressed by the <code>@name</code> you type.'
    },
    {
      type: 'faq',
      id: 'faq-heading',
      title: '❓ FAQ (Kling 4.0)'
    },
    {
      type: 'table',
      id: 'tech-heading',
      title: '⚙️ Kling 4.0 Technical Specs',
      ariaLabel: 'Kling 4.0 capabilities',
      headers: ['Workflow', 'modelKey', 'Required', 'Key controls'],
      rows: [
        [
          '<strong>Keyframe to Video</strong>',
          '<code>kling-4.0-keyframe-to-video</code>',
          'Prompt (≤8000)',
          'First / ≤8 middle / last keyframes; duration 3–30s; 720p/1080p/4k; SDR/HDR; aspect auto/16:9/9:16/1:1/21:9/4:3/3:4'
        ],
        [
          '<strong>Reference to Video</strong>',
          '<code>kling-4.0-reference-to-video</code>',
          'Prompt (≤8000)',
          '≤10 images + ≤5 videos + ≤7 subjects + ≤3 voices (≤15 total); duration 3–30s; 720p/1080p/4k; SDR/HDR; no_video/with_video pricing'
        ]
      ],
      note: 'Pricing is <strong>per second</strong>, keyed on <strong>resolution</strong> (720p / 1080p / 4k). Reference to Video adds a <strong>scene</strong> dimension—<code>no_video</code> or <code>with_video</code> depending on whether a reference video is uploaded. Total credits appear on the Generate button.'
    },
    {
      type: 'workflows',
      id: 'workflows-heading',
      title: 'Kling 4.0 — Two Workflows',
      items: [
        {
          name: 'Kling 4.0 Keyframe to Video',
          title: '4.0 Keyframe',
          description: 'Chain a first frame, ≤8 middle keyframes and a last frame, 3–30s up to 4K HDR.',
          path: '/home/kling/4-0-keyframe-to-video',
          icon: 'fas fa-circle-play'
        },
        {
          name: 'Kling 4.0 Reference to Video',
          title: '4.0 Reference',
          description: 'Mix up to 15 images, videos, subjects and voices in one prompt.',
          path: '/home/kling/4-0-reference-to-video',
          icon: 'fas fa-shapes'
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
      html: '⚡ Need speed over extra control? <a href="/home/kling/4-0-flash-keyframe-to-video" class="seo-inline-link">Kling 4.0 Flash Keyframe</a> and <a href="/home/kling/4-0-flash-reference-to-video" class="seo-inline-link">Flash Reference</a> keep the 8000-char prompt at 3–20s / 720p–1080p with the same per-second model.'
    },
    {
      pricing: false,
      html: '🎛️ Want multi-shot storytelling instead of keyframe chains? <a href="/home/kling/3-0-omni-reference-to-video" class="seo-inline-link">Kling 3.0 Omni Reference</a> adds smart/custom multi-shot and native audio, also billed per second.'
    },
    {
      pricing: false,
      html: '🖼️ Need stills before motion? <a href="/home/kling/4-0-image" class="seo-inline-link">Kling 4.0 Image</a> generates 1–10 coherent images (up to 8K) from one prompt with references and subjects—billed per image, then feed the best frames into 4.0 Keyframe to Video.'
    }
  ],
  watchPathIncludes: '/home/kling/4-0-'
}
