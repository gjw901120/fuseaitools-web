/**
 * Vidu SEO 内容数据（Q4 Image to Video / Q4 Reference to Video）
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：ViduSeoContent.vue）
 */
export default {
  component: 'ViduSeoContent',
  rootId: 'vidu-section',
  rootClass: 'vidu-seo',
  meta: {
    name: 'Vidu Q4 Video on FuseAITools',
    category: 'MultimediaApplication',
    description: 'Vidu Q4 video on FuseAITools—Image-to-Video animates a first-frame still and inherits its aspect ratio, while Reference-to-Video composes a scene from up to 15 reference images plus up to 3 voice clips. Billed per second of duration times output resolution (540p/720p/1080p/2k/4k).'
  },
  badge: '🎬 Vidu · Q4 AI Video · Per-second × Resolution',
  introByPath: {
    '/home/vidu/q4-image-to-video': {
      title: '🖼️ Vidu Q4 Image to Video — Animate a Single Frame',
      lead: 'Vidu Q4 Image to Video turns one <strong>first-frame image</strong> into a moving clip and <strong>inherits that image\'s aspect ratio</strong>. Add an optional <strong>motion &amp; scene prompt (≤20000 chars)</strong>, pick a <strong>duration (3–16s)</strong> and an <strong>output resolution (540p/720p/1080p/2k/4k)</strong>, and toggle <strong>synced audio</strong> for dialogue and effects. Credits bill <strong>per second × resolution</strong>.'
    },
    '/home/vidu/q4-reference-to-video': {
      title: '🎭 Vidu Q4 Reference to Video — Compose from References',
      lead: 'Vidu Q4 Reference to Video builds a clip from <strong>1–15 reference images</strong> plus up to <strong>3 MP3 voice clips</strong>, steered by a required <strong>prompt</strong> that can cite each input by order ("the man in reference image 2 says … using reference audio 1"). Set <strong>duration (3–16s)</strong>, <strong>resolution (540p–4k)</strong>, an <strong>aspect ratio (16:9 / 9:16 / 1:1 / 4:3 / 3:4)</strong> and <strong>synced audio</strong>. Credits bill <strong>per second × resolution</strong>.'
    }
  },
  definitionByPath: {
    '/home/vidu/q4-image-to-video': {
      title: 'What is Vidu Q4 Image to Video?',
      body: '<strong>Vidu Q4 Image to Video</strong> (<code>vidu-q4-image-to-video</code>) animates a single first-frame image (JPG/JPEG/PNG/WEBP ≤50MB) into a video. The output takes the source image\'s aspect ratio, you can describe the motion with an optional prompt, choose 3–16 seconds of duration and 540p–4k resolution, and enable synchronized audio. Pricing is per second of duration multiplied by the resolution.'
    },
    '/home/vidu/q4-reference-to-video': {
      title: 'What is Vidu Q4 Reference to Video?',
      body: '<strong>Vidu Q4 Reference to Video</strong> (<code>vidu-q4-reference-to-video</code>) composes a video from multiple references: 1–15 images and up to 3 MP3 clips (3–12s each). A required prompt references inputs by their order to keep characters and voices consistent, with 3–16s duration, 540p–4k resolution, an explicit aspect ratio and an audio toggle.'
    }
  },
  faqByPath: {
    '/home/vidu/q4-image-to-video': [
      {
        question: 'Do I need a prompt for Image to Video?',
        answer: 'No—the prompt is <strong>optional (≤20000 chars)</strong>. You only must supply a <strong>first-frame image</strong>; the model animates it and inherits its aspect ratio. Use the prompt to describe the motion and scene you want.'
      },
      {
        question: 'How do duration and resolution affect the price?',
        answer: 'Pricing is <strong>per second × resolution</strong>. Set duration between <strong>3 and 16 seconds</strong> (default 5) and choose <strong>540p, 720p, 1080p, 2k or 4k</strong> (default 720p). The credits estimate updates live on the Generate button.'
      }
    ],
    '/home/vidu/q4-reference-to-video': [
      {
        question: 'How many references can I attach?',
        answer: 'Reference to Video accepts <strong>1 to 15 reference images</strong> and <strong>up to 3 MP3 audio clips</strong> (each 3–12 seconds, ≤50MB). Reference them inside the prompt by order—e.g. "the woman in reference image 1 replies using reference audio 2"—to hold identities and voices steady.'
      },
      {
        question: 'Can I control aspect ratio and audio?',
        answer: 'Yes. Unlike Image to Video (which inherits the frame\'s ratio), Reference to Video exposes an <strong>aspect ratio</strong> of 16:9 / 9:16 / 1:1 / 4:3 / 3:4, and an <strong>audio toggle (default on)</strong> for synced dialogue and sound effects.'
      }
    ]
  },
  commonFaq: [
    {
      question: 'Do I need a local GPU for Vidu?',
      answer: 'No—everything runs in the cloud on FuseAITools. Credits are calculated per second of duration multiplied by the chosen resolution.'
    },
    {
      question: 'How is Vidu priced on FuseAITools?',
      answer: '<strong>Per second × resolution</strong>: the credits for one second at the selected resolution are multiplied by the duration. The total shows on the Generate button. See <a href="/pricing" class="seo-pricing-link">pricing</a>.'
    },
    {
      question: 'What is the difference between Q4 Image to Video and Q4 Reference to Video?',
      answer: '<a href="/home/vidu/q4-image-to-video" class="seo-inline-link">Q4 Image to Video</a> animates one first-frame still and inherits its aspect ratio. <a href="/home/vidu/q4-reference-to-video" class="seo-inline-link">Q4 Reference to Video</a> composes a scene from 1–15 images plus up to 3 voice clips with an explicit aspect ratio and a required prompt that cites inputs by order.'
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
      title: '🎬 Vidu on FuseAITools',
      html: '<strong>Vidu</strong> brings the <strong>Vidu Q4</strong> video model to <a href="/" class="seo-inline-link">FuseAITools</a> as two workflows—an <strong>image-to-video</strong> animator and a <strong>reference-to-video</strong> composer. Image to Video turns a single first frame into motion while keeping the source aspect ratio; Reference to Video blends many reference images and voice clips into one coherent scene. Both render with optional synchronized audio and share the same <strong>per-second × resolution</strong> price and 3–16 second duration range. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Vidu Core Features',
      items: [
        { icon: '🖼️', title: 'First-frame animation', description: 'Bring a single still to life, inheriting its aspect ratio.' },
        { icon: '🎭', title: 'Up to 15 references', description: 'Compose characters and objects from many reference images.' },
        { icon: '🎙️', title: 'Voice-clip references', description: 'Attach up to 3 MP3 clips to keep dialogue consistent.' },
        { icon: '🔊', title: 'Synced audio', description: 'Toggle on-model dialogue and sound effects (default on).' },
        { icon: '📐', title: 'Explicit aspect ratio', description: '16:9 / 9:16 / 1:1 / 4:3 / 3:4 on the reference workflow.' },
        { icon: '🎚️', title: '540p up to 4k', description: 'Per-second × resolution billing, up to 4k output.' }
      ]
    },
    {
      type: 'badges',
      id: 'scenarios-heading',
      title: '🎯 Built for These Scenarios',
      items: [
        'Animating product stills',
        'Multi-character scenes',
        'Dialogue-driven clips',
        'Social-first verticals',
        'Storyboard-to-video'
      ]
    },
    {
      type: 'table',
      id: 'compare-heading',
      title: '📊 Q4 Image to Video vs Q4 Reference to Video',
      ariaLabel: 'Vidu two workflows',
      headers: ['Dimension', 'Q4 Image to Video', 'Q4 Reference to Video'],
      rows: [
        ['<strong>Purpose</strong>', 'Animate one first-frame image', 'Compose a scene from references'],
        ['<strong>Prompt</strong>', { html: 'Optional (≤20000)', colspan: 1 }, 'Required (≤20000), cites inputs by order'],
        ['<strong>Images</strong>', '1 first frame', '1–15 reference images'],
        ['<strong>Audio clips</strong>', { html: '—', colspan: 1 }, 'Up to 3 MP3 (3–12s each)'],
        ['<strong>Duration</strong>', '3–16s (default 5)', '3–16s (default 5)'],
        ['<strong>Resolution</strong>', '540p / 720p / 1080p / 2k / 4k', '540p / 720p / 1080p / 2k / 4k'],
        ['<strong>Aspect ratio</strong>', 'Inherited from image', '16:9 / 9:16 / 1:1 / 4:3 / 3:4'],
        ['<strong>Billing</strong>', { html: 'Per second × resolution', colspan: 2 }]
      ],
      note: 'Both workflows offer a synced-audio toggle (default on); Image to Video takes its framing from the uploaded first frame.'
    },
    {
      type: 'faq',
      id: 'faq-heading',
      title: '❓ FAQ (Vidu)'
    },
    {
      type: 'table',
      id: 'tech-heading',
      title: '⚙️ Vidu Technical Specs',
      ariaLabel: 'Vidu capabilities',
      headers: ['Workflow', 'modelKey', 'Required', 'Key controls'],
      rows: [
        [
          '<strong>Q4 Image to Video</strong>',
          '<code>vidu-q4-image-to-video</code>',
          'imageUrl (first frame)',
          'prompt ≤20000; duration 3–16s (default 5); resolution 540p/720p/1080p/2k/4k; audio on/off; aspect inherited from image'
        ],
        [
          '<strong>Q4 Reference to Video</strong>',
          '<code>vidu-q4-reference-to-video</code>',
          'prompt (≤20000) + 1–15 referenceImageUrls',
          'referenceAudioUrls ≤3 (MP3, 3–12s); duration 3–16s; resolution 540p–4k; aspectRatio 16:9/9:16/1:1/4:3/3:4; audio on/off'
        ]
      ],
      note: 'Pricing is <strong>per second of duration × resolution (quality)</strong>. Total credits appear on the Generate button.'
    },
    {
      type: 'workflows',
      id: 'workflows-heading',
      title: 'Vidu — Two Workflows',
      items: [
        {
          name: 'Vidu Q4 Image to Video',
          title: 'Q4 Image to Video',
          description: 'Animate one first-frame image with optional motion prompt, 3–16s, 540p–4k, synced audio.',
          path: '/home/vidu/q4-image-to-video',
          icon: 'fas fa-image'
        },
        {
          name: 'Vidu Q4 Reference to Video',
          title: 'Q4 Reference to Video',
          description: 'Compose from 1–15 reference images plus up to 3 voice clips with a prompt citing inputs by order.',
          path: '/home/vidu/q4-reference-to-video',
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
      html: '🔗 Start from a single still on <a href="/home/vidu/q4-image-to-video" class="seo-inline-link">Q4 Image to Video</a>, or orchestrate multiple subjects and voices on <a href="/home/vidu/q4-reference-to-video" class="seo-inline-link">Q4 Reference to Video</a>.'
    },
    {
      pricing: false,
      html: '🎙️ Want a cleaner narration track for your Vidu clip? Produce voiceover with <a href="/home/elevenlabs/multilingual-v2" class="seo-inline-link">ElevenLabs Multilingual V2</a> and mix it in during editing.'
    }
  ],
  watchPathIncludes: '/home/vidu/'
}
