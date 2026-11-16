/**
 * GeminiOmni SEO 内容数据（1.2 Video 统一入口 / 1.2 Extend）
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：GeminiOmniSeoContent.vue）
 */
export default {
  component: 'GeminiOmniSeoContent',
  rootId: 'gemini-omni-section',
  rootClass: 'gemini-omni-seo',
  meta: {
    name: 'GeminiOmni Flash 1.2 Video on FuseAITools',
    category: 'MultimediaApplication',
    description: 'Gemini Omni Flash 1.2 video on FuseAITools—a unified entry for text, reference images, character IDs, first/last frame and video edit, plus extend from a prior task. Billed per second of duration times output resolution (360p/720p/1080p/4k).'
  },
  badge: '🌐 GeminiOmni · Unified-Entry AI Video · Per-second × Resolution',
  introByPath: {
    '/home/gemini-omni/1-2': {
      title: '🌐 GeminiOmni 1.2 Video — One Unified Entry',
      lead: 'Gemini Omni Flash 1.2 turns one prompt into video through <strong>five mutually exclusive input modes</strong>—pure <strong>text</strong>, up to <strong>6 reference images</strong>, up to <strong>2 character IDs</strong>, a <strong>first frame (plus optional last frame)</strong>, or a <strong>single uploaded video to edit</strong>. Set a <strong>duration (3–15s)</strong>, an <strong>output resolution (360p/720p/1080p/4k)</strong>, an <strong>aspect ratio (16:9 / 9:16 / auto)</strong> and an optional <strong>seed</strong>. Credits bill <strong>per second × resolution</strong>.'
    },
    '/home/gemini-omni/extend': {
      title: '🎞️ GeminiOmni 1.2 Extend — Continue a Clip',
      lead: 'Pick any completed 1.2 (or prior extend) task and continue it for a new <strong>3–10 second segment</strong>. Add a <strong>prompt</strong> and up to <strong>3 reference images</strong> to keep faces and objects consistent. The <strong>resolution inherits the source video</strong> (360p/720p) and credits bill <strong>per second × source resolution</strong>.'
    }
  },
  definitionByPath: {
    '/home/gemini-omni/1-2': {
      title: 'What is GeminiOmni 1.2 Video?',
      body: '<strong>GeminiOmni 1.2 Video</strong> (<code>gemini-omni-flash-1-2</code>) is Google\'s Gemini Omni Flash video model offered as a single <strong>unified entry</strong>: the same endpoint generates from text, reference images, character IDs, first/last frame keyframes, or edits an existing clip. Duration runs 3–15 seconds (3–10 for first-last frame), with 360p/720p/1080p/4k output and per-second × resolution billing.'
    },
    '/home/gemini-omni/extend': {
      title: 'What is GeminiOmni 1.2 Extend?',
      body: '<strong>GeminiOmni 1.2 Extend</strong> (<code>gemini-omni-flash-1-2-extend</code>) continues a finished clip by a new 3–10 second segment. You select a completed source task, write a prompt, optionally attach up to 3 reference images, and the output resolution matches the source video (360p/720p only).'
    }
  },
  faqByPath: {
    '/home/gemini-omni/1-2': [
      {
        question: 'How does one entry handle so many inputs?',
        answer: 'The 1.2 Video tab is a <strong>segmented input mode</strong>: Text, Reference (up to 6 images), Character (up to 2 IDs), Frame (first frame, optional last frame) and Video Edit (one clip). Each mode maps to different fields on the same model, and they are <strong>mutually exclusive</strong>—a first/last frame cannot be combined with reference images or a video.'
      },
      {
        question: 'How does duration and resolution affect the price?',
        answer: 'Pricing is <strong>per second × resolution</strong>. Set duration between <strong>3 and 15 seconds</strong> (3–10 in first-last frame mode; video edit follows the source clip) and choose <strong>360p, 720p, 1080p or 4k</strong>. The credits estimate updates live on the Generate button.'
      }
    ],
    '/home/gemini-omni/extend': [
      {
        question: 'Which clips can I extend?',
        answer: 'Any <strong>completed</strong> 1.2 Video or prior Extend task whose source video is <strong>360p or 720p and no longer than 15 seconds</strong>. Select it from the task dropdown; the resolution is read automatically and cannot be changed.'
      },
      {
        question: 'Do reference images help keep characters consistent?',
        answer: 'Yes—1.2 Extend accepts <strong>up to 3 reference image URLs</strong> to preserve people and objects across the new segment, alongside the required prompt and a 3–10s new-segment duration.'
      }
    ]
  },
  commonFaq: [
    {
      question: 'Do I need a local GPU for GeminiOmni?',
      answer: 'No—everything runs in the cloud on FuseAITools. Credits are calculated per second of duration multiplied by the chosen or inherited resolution.'
    },
    {
      question: 'How is GeminiOmni priced on FuseAITools?',
      answer: '<strong>Per second × resolution</strong>: the credits for one second at the selected resolution are multiplied by the duration. The total shows on the Generate button. See <a href="/pricing" class="seo-pricing-link">pricing</a>.'
    },
    {
      question: 'What is the difference between 1.2 Video and 1.2 Extend?',
      answer: '<a href="/home/gemini-omni/1-2" class="seo-inline-link">1.2 Video</a> generates from scratch via a unified text / reference / character / frame / edit entry at 360p–4k. <a href="/home/gemini-omni/extend" class="seo-inline-link">1.2 Extend</a> continues an existing 360p/720p clip by 3–10s at the source resolution.'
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
      title: '🌐 GeminiOmni on FuseAITools',
      html: '<strong>GeminiOmni</strong> brings Google\'s <strong>Gemini Omni Flash 1.2</strong> video model to <a href="/" class="seo-inline-link">FuseAITools</a> as two workflows—a <strong>unified-entry generator</strong> and a <strong>clip extender</strong>. Instead of separate pages per capability, the 1.2 Video tab switches between five mutually exclusive input modes (text, reference images, character IDs, first/last frame, video edit) that all share one model, one duration slider and one per-second × resolution price. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ GeminiOmni Core Features',
      items: [
        { icon: '🧩', title: 'Five-in-one entry', description: 'Text, reference, character, frame and video edit share one model.' },
        { icon: '🖼️', title: 'Up to 6 references', description: 'Steer style and subjects with multiple reference images.' },
        { icon: '🎭', title: 'Character IDs', description: 'Lock recurring characters with up to 2 IDs.' },
        { icon: '🎬', title: 'First / last frame', description: 'Keyframe a transition between a start and end image.' },
        { icon: '✂️', title: 'Video edit', description: 'Re-render an uploaded clip; output follows the source.' },
        { icon: '📐', title: '360p up to 4k', description: 'Per-second × resolution billing, up to 4k output.' }
      ]
    },
    {
      type: 'badges',
      id: 'scenarios-heading',
      title: '🎯 Built for These Scenarios',
      items: [
        'Prompt-to-video drafts',
        'Reference-driven scenes',
        'Character consistency',
        'Keyframe transitions',
        'Clip extension & editing'
      ]
    },
    {
      type: 'table',
      id: 'compare-heading',
      title: '📊 1.2 Video vs 1.2 Extend',
      ariaLabel: 'GeminiOmni two workflows',
      headers: ['Dimension', '1.2 Video', '1.2 Extend'],
      rows: [
        ['<strong>Purpose</strong>', 'Generate from a unified entry', 'Continue a completed clip'],
        ['<strong>Input modes</strong>', 'Text / Reference / Character / Frame / Edit', { html: 'Source task ID + prompt', colspan: 1 }],
        ['<strong>Duration</strong>', '3–15s (3–10s first-last frame)', '3–10s new segment'],
        ['<strong>Resolution</strong>', '360p / 720p / 1080p / 4k', { html: 'Inherited from source (360p/720p)', colspan: 1 }],
        ['<strong>References</strong>', { html: 'Up to 6 images, ≤2 character IDs', colspan: 1 }, 'Up to 3 images'],
        ['<strong>Billing</strong>', { html: 'Per second × resolution', colspan: 2 }]
      ],
      note: 'Extend reads its resolution and consistency anchors from the selected source task.'
    },
    {
      type: 'faq',
      id: 'faq-heading',
      title: '❓ FAQ (GeminiOmni)'
    },
    {
      type: 'table',
      id: 'tech-heading',
      title: '⚙️ GeminiOmni Technical Specs',
      ariaLabel: 'GeminiOmni capabilities',
      headers: ['Workflow', 'modelKey', 'Required', 'Key controls'],
      rows: [
        [
          '<strong>1.2 Video</strong>',
          '<code>gemini-omni-flash-1-2</code>',
          'Prompt (≤20000) + duration (3–15s)',
          'Reference imageUrls ≤6; characterIds ≤2; first/last frame; videoList ≤1; resolution 360p/720p/1080p/4k; aspectRatio 16:9/9:16/auto; seed 10000–99999'
        ],
        [
          '<strong>1.2 Extend</strong>',
          '<code>gemini-omni-flash-1-2-extend</code>',
          'taskId + prompt (≤20000) + duration (3–10s)',
          'imageUrls ≤3; resolution inherited from source (360p/720p)'
        ]
      ],
      note: 'Pricing is <strong>per second of duration × resolution (quality)</strong>. Total credits appear on the Generate button.'
    },
    {
      type: 'workflows',
      id: 'workflows-heading',
      title: 'GeminiOmni — Two Workflows',
      items: [
        {
          name: 'GeminiOmni 1.2 Video',
          title: '1.2 Video',
          description: 'Unified entry: text, reference, character, first/last frame, or video edit at 360p–4k.',
          path: '/home/gemini-omni/1-2',
          icon: 'fas fa-clapperboard'
        },
        {
          name: 'GeminiOmni 1.2 Extend',
          title: '1.2 Extend',
          description: 'Continue a completed 360p/720p clip by a new 3–10s segment with reference consistency.',
          path: '/home/gemini-omni/extend',
          icon: 'fas fa-forward'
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
      html: '🔗 Made a clip you want longer? Send it to <a href="/home/gemini-omni/extend" class="seo-inline-link">1.2 Extend</a> to continue by 3–10s, or start fresh on <a href="/home/gemini-omni/1-2" class="seo-inline-link">1.2 Video</a> with the text / reference / character / frame / edit entry.'
    },
    {
      pricing: false,
      html: '🎙️ Need a voiceover for your GeminiOmni clip? Generate narration with <a href="/home/elevenlabs/multilingual-v2" class="seo-inline-link">ElevenLabs Multilingual V2</a> and layer it in during editing.'
    }
  ],
  watchPathIncludes: '/home/gemini-omni/'
}
