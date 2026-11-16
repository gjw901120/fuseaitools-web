/**
 * Omnihuman SEO 内容数据（1.5 Portrait Animation / 2.0 Audio to Video）
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：OmnihumanSeoContent.vue）
 */
export default {
  component: 'OmnihumanSeoContent',
  rootId: 'omnihuman-section',
  rootClass: 'omnihuman-seo',
  meta: {
    name: 'Omnihuman Audio-Driven Digital Human Video on FuseAITools',
    category: 'MultimediaApplication',
    description: 'Omnihuman audio-driven digital human video on FuseAITools—1.5 portrait animation (audio under 60s, 720p/1080p) and 2.0 audio-to-video (4–300s), both lip-synced to your own audio with per-second billing.'
  },
  badge: '🧬 Omnihuman · Audio-Driven Digital Human · Per-second',
  introByPath: {
    '/home/omnihuman/1-5': {
      title: '🧬 Omnihuman 1.5 Portrait Animation',
      lead: 'Drive a single portrait with your own audio. Upload one <strong>image URL</strong> and one <strong>audio URL</strong>, set the <strong>duration (1–59s, audio must be under 60s)</strong>, and optionally add up to <strong>5 mask images</strong>, a <strong>prompt (≤300 characters)</strong>, an <strong>output resolution (720 or 1080, default 1080)</strong>, a <strong>fast mode</strong> toggle and a <strong>seed</strong>. Credits bill <strong>per second</strong> of audio duration.'
    },
    '/home/omnihuman/2-0': {
      title: '🎬 Omnihuman 2.0 Audio to Video',
      lead: 'Animate one source image from a longer audio track. Upload <strong>one image</strong> and <strong>one audio URL</strong>, set the <strong>duration (4–300s)</strong>, optionally add a <strong>prompt (≤300 characters)</strong> and toggle the <strong>watermark</strong>. Credits bill <strong>per second</strong> of audio duration.'
    }
  },
  definitionByPath: {
    '/home/omnihuman/1-5': {
      title: 'What is Omnihuman 1.5 Portrait Animation?',
      body: '<strong>Omnihuman 1.5 Portrait Animation</strong> (<code>omnihuman-1-5</code>)—an audio-driven talking-head model from ByteDance. It animates a single portrait to lip-sync an uploaded voice track (under 60 seconds), with optional region masks, an optional prompt, 720p/1080p output, a fast mode and a reproducible seed.'
    },
    '/home/omnihuman/2-0': {
      title: 'What is Omnihuman 2.0 Audio to Video?',
      body: '<strong>Omnihuman 2.0 Audio to Video</strong> (<code>omnihuman-2-0</code>)—ByteDance\'s audio-driven video generator for longer clips. It animates one source image against an audio track of 4–300 seconds, with an optional prompt and watermark toggle.'
    }
  },
  faqByPath: {
    '/home/omnihuman/1-5': [
      {
        question: 'How long can the audio be?',
        answer: 'The 1.5 portrait animation requires audio <strong>under 60 seconds</strong>—you set a <strong>duration of 1–59 seconds</strong>, which is also the billing basis. The model lip-syncs the portrait to that voice track.'
      },
      {
        question: 'What are mask images for?',
        answer: 'Up to <strong>5 optional mask images</strong> let you steer which regions of the portrait animate. The output <strong>resolution is 720 or 1080</strong> (default 1080); you can also enable <strong>fast mode</strong> for quicker drafts and lock a <strong>seed</strong> for reproducibility.'
      }
    ],
    '/home/omnihuman/2-0': [
      {
        question: 'How long can clips be on 2.0?',
        answer: '<strong>2.0 Audio to Video</strong> accepts a <strong>duration of 4–300 seconds</strong> driven by your uploaded audio, animating <strong>one source image</strong>. Billing is per second of that duration.'
      },
      {
        question: 'Is the watermark optional?',
        answer: 'Yes—<code>enableWatermark</code> defaults to <strong>true</strong>. You can turn it off in the form. An optional <strong>prompt up to 300 characters</strong> can further guide the motion.'
      }
    ]
  },
  commonFaq: [
    {
      question: 'Do I need a local GPU for Omnihuman?',
      answer: 'No—both workflows run in the cloud on FuseAITools. Credits are calculated per second of the audio duration you provide.'
    },
    {
      question: 'How is Omnihuman priced on FuseAITools?',
      answer: '<strong>Per second</strong>: the credits for one audio second at the selected model are multiplied by the <strong>duration</strong> you set. The total shows on the Generate button. See <a href="/pricing" class="seo-pricing-link">pricing</a>.'
    },
    {
      question: 'What is the difference between 1.5 and 2.0?',
      answer: '<a href="/home/omnihuman/1-5" class="seo-inline-link">1.5 Portrait Animation</a> is a short-form talking head (audio under 60s) with masks, resolution, fast mode and seed controls. <a href="/home/omnihuman/2-0" class="seo-inline-link">2.0 Audio to Video</a> handles longer tracks (4–300s) from a single source image with a watermark toggle.'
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
      title: '🧬 Omnihuman on FuseAITools',
      html: '<strong>Omnihuman</strong> is ByteDance\'s audio-driven digital human family on <a href="/" class="seo-inline-link">FuseAITools</a>, offered as two workflows—<strong>1.5 Portrait Animation</strong> and <strong>2.0 Audio to Video</strong>. Both animate a portrait or source image to lip-sync an audio track you upload, and both bill with a straightforward <strong>per-second rate multiplied by the audio duration</strong>. 1.5 targets short talking heads (under 60s) with region masks, resolution, fast mode and seed controls; 2.0 handles longer tracks (4–300s) from one image with an optional watermark. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Omnihuman Core Features',
      items: [
        { icon: '🎙️', title: 'Audio-driven lip sync', description: 'Animate a portrait or image against your own voice track.' },
        { icon: '🖼️', title: 'Single-image input', description: 'One portrait (1.5) or source image (2.0) drives the whole clip.' },
        { icon: '🎭', title: 'Region masks (1.5)', description: 'Add up to 5 masks to steer which regions animate.' },
        { icon: '📏', title: 'Wide duration range', description: '1–59s on 1.5, 4–300s on 2.0, billed per second.' },
        { icon: '⚡', title: 'Fast mode & seed (1.5)', description: 'Draft quickly with fast mode, lock results with a seed.' },
        { icon: '☁️', title: 'Cloud on FuseAITools', description: 'Per-second credits shown before you generate.' }
      ]
    },
    {
      type: 'badges',
      id: 'scenarios-heading',
      title: '🎯 Built for These Scenarios',
      items: [
        'Talking-head avatars',
        'Voiceover presenters',
        'Character dubbing',
        'Long-form narration',
        'Social + explainers'
      ]
    },
    {
      type: 'table',
      id: 'compare-heading',
      title: '📊 1.5 Portrait vs 2.0 Audio to Video',
      ariaLabel: 'Omnihuman two workflows',
      headers: ['Dimension', '1.5 Portrait Animation', '2.0 Audio to Video'],
      rows: [
        ['<strong>Main input</strong>', 'One portrait image + one audio URL', 'One source image + one audio URL'],
        ['<strong>Duration</strong>', '1–59s (audio <60s)', '4–300s'],
        ['<strong>Masks</strong>', { html: 'Up to 5 optional <code>maskUrls</code>', colspan: 1 }, { html: 'None', colspan: 1 }],
        ['<strong>Resolution</strong>', '720 / 1080 (default 1080)', { html: 'Model default', colspan: 1 }],
        ['<strong>Extras</strong>', 'Fast mode, seed', 'Watermark toggle (default on)'],
        ['<strong>Prompt</strong>', { html: 'Optional, ≤300 characters', colspan: 2 }],
        ['<strong>Billing</strong>', { html: 'Per second × duration', colspan: 2 }]
      ],
      note: 'Duration is read from your audio and is the billing basis for both workflows.'
    },
    {
      type: 'faq',
      id: 'faq-heading',
      title: '❓ FAQ (Omnihuman)'
    },
    {
      type: 'table',
      id: 'tech-heading',
      title: '⚙️ Omnihuman Technical Specs',
      ariaLabel: 'Omnihuman capabilities',
      headers: ['Workflow', 'modelKey', 'Required', 'Key controls'],
      rows: [
        [
          '<strong>1.5 Portrait Animation</strong>',
          '<code>omnihuman-1-5</code>',
          'One imageUrl + one audioUrl + duration (1–59s)',
          'Optional ≤5 maskUrls; prompt ≤300; outputResolution 720/1080; peFastMode; seed'
        ],
        [
          '<strong>2.0 Audio to Video</strong>',
          '<code>omnihuman-2-0</code>',
          'One image + one audioUrl + duration (4–300s)',
          'Optional prompt ≤300; enableWatermark (default true)'
        ]
      ],
      note: 'Pricing is <strong>per second</strong> of the audio <strong>duration</strong>. Total credits appear on the Generate button.'
    },
    {
      type: 'workflows',
      id: 'workflows-heading',
      title: 'Omnihuman — Two Workflows',
      items: [
        {
          name: 'Omnihuman 1.5 Portrait Animation',
          title: '1.5 Portrait',
          description: 'Audio-driven talking head, audio under 60s, masks, resolution, fast mode, seed.',
          path: '/home/omnihuman/1-5',
          icon: 'fas fa-user-astronaut'
        },
        {
          name: 'Omnihuman 2.0 Audio to Video',
          title: '2.0 Video',
          description: 'Animate one image from a 4–300s audio track with a watermark toggle.',
          path: '/home/omnihuman/2-0',
          icon: 'fas fa-wave-square'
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
      html: '🔗 Need a longer voice track? Switch to <a href="/home/omnihuman/2-0" class="seo-inline-link">2.0 Audio to Video</a> (4–300s) for narration, or stay on <a href="/home/omnihuman/1-5" class="seo-inline-link">1.5 Portrait Animation</a> for short talking heads under 60s.'
    },
    {
      pricing: false,
      html: '🎙️ Driving audio from text first? Generate a voiceover with <a href="/home/elevenlabs/multilingual-v2" class="seo-inline-link">ElevenLabs Multilingual V2</a>, then upload it as the Omnihuman audio track.'
    }
  ],
  watchPathIncludes: '/home/omnihuman/'
}
