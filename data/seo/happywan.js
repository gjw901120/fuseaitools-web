/**
 * HappyWan SEO 内容数据（HappyWan Video / HappyWan Prime Video）
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：HappyWanSeoContent.vue）
 */
export default {
  component: 'HappyWanSeoContent',
  rootId: 'happywan-section',
  rootClass: 'happywan-seo',
  meta: {
    name: 'HappyWan Video on FuseAITools',
    description: 'HappyWan on FuseAITools—unified-entry video generation covering text-to-video, first/last-frame and full reference workflows (up to 50 images, 10 videos, 10 audio clips) with auto/reference/edit/extend task types. HappyWan Prime adds 4K with HDR and input-video pricing scenes. Billed per second of duration times output resolution.'
  },
  badge: '🎬 HappyWan · Unified-Entry AI Video · Per-second × Resolution',
  introByPath: {
    '/home/happywan/video': {
      title: '🎬 HappyWan Video — One Entry for Text, Frames and References',
      lead: 'HappyWan Video folds five jobs into <strong>one form</strong>: plain text-to-video, a <strong>first/last-frame</strong> lane, and a <strong>full-reference</strong> lane that accepts up to <strong>50 images, 10 videos and 10 audio clips</strong> with a <strong>task type</strong> switch (auto / reference / edit / extend). Set <strong>duration 2–45s</strong> and <strong>480p/720p/1080p</strong> output; cite materials in the prompt as <code>Image1 / Video1 / Audio1</code>. Credits bill <strong>per second × resolution</strong>.'
    },
    '/home/happywan/video-prime': {
      title: '⚡ HappyWan Prime Video — 4K, HDR and a Dedicated Input-Video Rate',
      lead: 'HappyWan Prime keeps the identical input contract of HappyWan Video and upgrades the output lane: <strong>4K resolution</strong> with an <strong>SDR/HDR dynamic range</strong> (HDR unlocked at 4K), <strong>UHD / DCI</strong> cinematic aspect ratios, and pricing that splits by whether you attach <strong>reference videos</strong>—an <strong>input_video</strong> rate when you do, an <strong>output_video</strong> rate when you don\'t, with 4K HDR as its own 4k_hdr tier. Still <strong>2–45s</strong>, still per-second billing.'
    }
  },
  definitionByPath: {
    '/home/happywan/video': {
      title: 'What is HappyWan Video?',
      body: '<strong>HappyWan Video</strong> (<code>happywan-video</code>) is a unified-entry video model: one request shape covers text-to-video, first/last-frame generation (the last frame can be sent alone or paired with the first), and reference-driven generation with up to 50 images, 10 videos and 10 audio clips. A <code>referenceTaskType</code> selector switches the same materials between composition, editing and extension—edit and extend require at least one reference video. Frame and reference inputs are mutually exclusive. Duration runs 2–45 seconds at 480p/720p/1080p, with an audio track toggle (default on) that does not change the unit price.'
    },
    '/home/happywan/video-prime': {
      title: 'What is HappyWan Prime Video?',
      body: '<strong>HappyWan Prime Video</strong> (<code>happywan-video-prime</code>) is the premium sibling of HappyWan Video. The input contract is the same—text, first/last frame, or up to 50 images + 10 videos + 10 audio clips with auto/reference/edit/extend task types—but the output ladder extends to <strong>4K</strong> with an <strong>HDR</strong> dynamic range (4K-only) and UHD/DCI ratios. Pricing adds a scene dimension: attaching reference videos bills at the input-video rate, otherwise the output-video rate applies, and 4K HDR is priced as a distinct 4k_hdr tier.'
    }
  },
  faqByPath: {
    '/home/happywan/video': [
      {
        question: 'What can I feed into HappyWan Video?',
        answer: 'Three mutually-exclusive lanes in one form: <strong>text only</strong> (prompt required), <strong>first/last frame</strong> (the last frame can be sent alone or with the first), or <strong>reference media</strong>—up to <strong>50 images, 10 videos and 10 audio clips</strong>. Frame inputs cannot be combined with references; with any media attached the prompt becomes optional.'
      },
      {
        question: 'What do the auto / reference / edit / extend task types do?',
        answer: 'They tell HappyWan how to treat your reference materials: <strong>auto</strong> (default) lets the model decide, <strong>reference</strong> re-composes a new scene from them, while <strong>edit</strong> and <strong>extend</strong> modify or continue an existing video and therefore <strong>require at least one reference video</strong>—in those two modes only the adaptive aspect ratio is supported.'
      }
    ],
    '/home/happywan/video-prime': [
      {
        question: 'How is Prime different from standard HappyWan Video?',
        answer: 'Same inputs, richer output and finer pricing. <a href="/home/happywan/video-prime" class="seo-inline-link">Prime</a> adds <strong>4K resolution</strong>, an <strong>HDR toggle</strong> (4K only, priced as the 4k_hdr tier), <strong>UHD/DCI</strong> ratios, and splits the per-second rate by scene: attaching reference videos bills at the <strong>input_video</strong> rate, without them at <strong>output_video</strong>. The <a href="/home/happywan/video" class="seo-inline-link">standard model</a> tops out at 1080p with a single per-second × resolution rate.'
      },
      {
        question: 'Do reference videos increase the bill?',
        answer: 'Yes on two fronts: the <strong>duration of input videos is billed</strong> as well, and on Prime a non-empty reference-video set switches the quote to the <strong>input_video</strong> price scene. The Generate button estimate follows both automatically.'
      }
    ]
  },
  commonFaq: [
    {
      question: 'How is HappyWan priced on FuseAITools?',
      answer: '<strong>Per second × resolution</strong>: the one-second rate for your chosen quality tier is multiplied by the duration (2–45s). Prime additionally picks its rate by whether reference videos are attached (input_video vs output_video) and prices 4K HDR as its own 4k_hdr tier. Audio on/off does not move the rate. See <a href="/pricing" class="seo-pricing-link">pricing</a>.'
    },
    {
      question: 'Which should I pick—Video or Prime?',
      answer: 'Use <a href="/home/happywan/video" class="seo-inline-link">HappyWan Video</a> for 1080p-and-below deliveries where price per second dominates. Move to <a href="/home/happywan/video-prime" class="seo-inline-link">HappyWan Prime</a> when a deliverable needs <strong>4K or HDR</strong>, cinematic UHD/DCI framing, or when you are editing/extending reference footage and want the dedicated input-video rate.'
    },
    {
      question: 'Do I need a local GPU for HappyWan?',
      answer: 'No—everything runs in the cloud on FuseAITools. New users receive <strong>10 free credits</strong> on sign-up, and the credits estimate updates live on the Generate button.'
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
      title: '🎬 HappyWan on FuseAITools',
      html: '<strong>HappyWan</strong> lands on <a href="/" class="seo-inline-link">FuseAITools</a> as a two-lane video family built around a <strong>unified entry</strong>: instead of separate tools for text, frames, references, editing and extension, one form carries all of them, with a task-type switch redirecting the same materials. <a href="/home/happywan/video" class="seo-inline-link">HappyWan Video</a> covers 480p–1080p production at a single per-second rate; <a href="/home/happywan/video-prime" class="seo-inline-link">HappyWan Prime</a> opens the premium ceiling—<strong>4K with HDR</strong>, UHD/DCI ratios and an <strong>input-video pricing scene</strong> for footage-driven jobs. Every clip runs 2–45 seconds with synchronized audio by default, billed per second × resolution. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ HappyWan Core Features',
      items: [
        { icon: '🧭', title: 'Unified entry', description: 'Text, first/last frame and reference workflows in one mutually-exclusive form.' },
        { icon: '🖼️', title: '50-image references', description: 'Anchor characters, products and styles with up to 50 reference images.' },
        { icon: '🎞️', title: 'Edit & extend', description: 'Task types turn reference videos into editing or continuation jobs.' },
        { icon: '🔊', title: 'Synced audio, free', description: 'Audio track on by default—never changes the per-second rate.' },
        { icon: '🏔️', title: '4K with HDR (Prime)', description: 'Premium lane renders 4K, with HDR as its own price tier.' },
        { icon: '🎚️', title: '2–45s continuous', description: 'A duration slider, not a menu—pay for exactly the seconds you set.' }
      ]
    },
    {
      type: 'badges',
      id: 'scenarios-heading',
      title: '🎯 Built for These Scenarios',
      items: [
        'Long-form clips up to 45s',
        'Character-consistent scenes',
        'Footage editing & extension',
        '4K HDR hero deliveries',
        'Product reference libraries'
      ]
    },
    {
      type: 'table',
      id: 'compare-heading',
      title: '📊 HappyWan Video vs HappyWan Prime Video',
      ariaLabel: 'HappyWan two lanes',
      headers: ['Dimension', 'HappyWan Video', 'HappyWan Prime Video'],
      rows: [
        ['<strong>Inputs</strong>', { html: 'text · first/last frame · ≤50 images + ≤10 videos + ≤10 audio', colspan: 2 }],
        ['<strong>Task types</strong>', { html: 'auto / reference / edit / extend (edit &amp; extend need a reference video)', colspan: 2 }],
        ['<strong>Duration</strong>', { html: '2–45s (slider)', colspan: 2 }],
        ['<strong>Resolution</strong>', '480p / 720p / 1080p', '480p / 720p / 1080p / <strong>4K</strong>'],
        ['<strong>Dynamic range</strong>', 'SDR', '<strong>SDR / HDR</strong> (HDR at 4K)'],
        ['<strong>Aspect ratios</strong>', 'adaptive, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16', 'all of those <strong>+ UHD / DCI</strong>'],
        ['<strong>Pricing</strong>', 'Per second × resolution', 'Per second × resolution (4k_hdr tier) × <strong>input_video / output_video scene</strong>']
      ],
      note: 'Both lanes bill reference-video duration and keep the audio toggle price-neutral; Prime separates the input-video price scene from output-only jobs.'
    },
    {
      type: 'faq',
      id: 'faq-heading',
      title: '❓ FAQ (HappyWan)'
    },
    {
      type: 'table',
      id: 'tech-heading',
      title: '⚙️ HappyWan Technical Specs',
      ariaLabel: 'HappyWan capabilities',
      headers: ['Workflow', 'modelKey', 'Required', 'Key controls'],
      rows: [
        [
          '<strong>HappyWan Video</strong>',
          '<code>happywan-video</code>',
          'prompt (text mode) or ≥1 media input',
          'first/last frame URLs; ≤50 referenceImageUrls; ≤10 referenceVideoUrls; ≤10 referenceAudioUrls; referenceTaskType auto/reference/edit/extend; duration 2–45s; resolution 480p/720p/1080p; aspect adaptive/21:9/16:9/4:3/1:1/3:4/9:16; audio; mp4/mov; returnLastFrame; nsfwChecker'
        ],
        [
          '<strong>HappyWan Prime Video</strong>',
          '<code>happywan-video-prime</code>',
          'prompt (text mode) or ≥1 media input',
          'same inputs plus resolution 4k and dynamicRange sdr/hdr (HDR at 4K; priced as 4k_hdr); aspect adds UHD/DCI; pricing scene input_video when reference videos are attached, otherwise output_video'
        ]
      ],
      note: 'Pricing is <strong>per second of duration × resolution (quality)</strong>, with Prime adding the input-video scene and 4K HDR tiers. Input video duration is also billed. Totals appear on the Generate button.'
    },
    {
      type: 'workflows',
      id: 'workflows-heading',
      title: 'HappyWan — Two Lanes',
      items: [
        {
          name: 'HappyWan Video',
          title: 'HappyWan Video',
          description: 'Unified entry—text, first/last frame, or up to 50 images + 10 videos + 10 audio with edit/extend task types; 2–45s, 480p–1080p.',
          path: '/home/happywan/video',
          icon: 'fas fa-wand-magic-sparkles'
        },
        {
          name: 'HappyWan Prime Video',
          title: 'HappyWan Prime Video',
          description: 'The premium lane—same inputs plus 4K with HDR, UHD/DCI ratios, and input_video/output_video pricing scenes.',
          path: '/home/happywan/video-prime',
          icon: 'fas fa-bolt'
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
      html: '🔗 Comparing unified-entry video lanes? <a href="/home/wan/v3-0-video" class="seo-inline-link">Wan 3.0</a> and its <a href="/home/wan/v3-0-video-prime" class="seo-inline-link">Prime sibling</a> share the same one-form philosophy at their own rates.'
    },
    {
      pricing: false,
      html: '🎞️ Need character-locking across shots? Try <a href="/home/kling/3-0-omni-reference-to-video" class="seo-inline-link">Kling 3.0 Omni Reference</a> or <a href="/home/pixverse/v6-reference-to-video" class="seo-inline-link">PixVerse V6 Reference</a> alongside HappyWan references.'
    }
  ],
  watchPathIncludes: '/home/happywan/'
}
