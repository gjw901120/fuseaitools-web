/**
 * SeedanceV26 SEO 内容数据
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：SeedanceV26SeoContent.vue）
 */
export default {
  component: 'SeedanceV26SeoContent',
  rootId: 'seedance-v2-6-section',
  rootClass: 'seedance-seo',
  meta: {
    name: 'Seedance 2.6 Video on FuseAITools',
    category: 'MultimediaApplication',
    description: 'Seedance 2.6 flagship multimodal video on FuseAITools—4K output, up to 30 reference images, 10 videos/audios, omni reference tasks, MP4/MOV export, 4–30s.'
  },
  badge: '👑 Seedance 2.6 · Flagship Omni Multimodal Video with 4K',
  introByPath: {
    '/home/seedance/v2-6': {
      title: '👑 Seedance 2.6',
      lead: 'Seedance 2.6 (<code>seedance-2-6</code>) is the flagship of the Seedance 2 family on FuseAITools—<strong>480p is gone, 4K is in</strong>. Drive generation from an optional prompt (up to <strong>20,480 characters</strong>) and/or first/last frames or a much larger reference budget: up to <strong>30 images, 10 videos and 10 audios</strong>. Set the <strong>omni reference task</strong> (auto / reference / edit / extend), export as <strong>MP4 or MOV</strong>, optionally return the last frame, and run <strong>4–30 seconds</strong> on a slider.'
    }
  },
  definitionByPath: {
    '/home/seedance/v2-6': {
      title: 'What is Seedance 2.6?',
      body: '<strong>Seedance 2.6</strong> on FuseAITools is ByteDance\'s highest-tier Seedance video model—<strong>720p / 1080p / 4K</strong> output at <strong>4–30 seconds</strong>, with the family\'s largest multimodal reference budget (≤30 images, ≤10 videos, ≤10 audios) and explicit <strong>reference / edit / extend</strong> task control. The prompt becomes optional when reference media is supplied, making it a true omni media-editing model rather than prompt-only generation.'
    }
  },
  faqByPath: {
    '/home/seedance/v2-6': [
      {
        question: 'How is Seedance 2.6 different from Seedance 2.5?',
        answer: 'Seedance 2.6 raises the reference budget from 9 images / 3 videos / 3 audios to <strong>30 / 10 / 10</strong>, makes the <strong>prompt optional</strong> when reference media is present, and introduces <strong>omni reference tasks</strong> (reference / edit / extend), <strong>MP4/MOV export</strong> and <strong>last-frame return</strong>. 2.6 drops the 480p draft tier. Both share 4–30s duration, 4K output and per-second billing.'
      },
      {
        question: 'Can I run Seedance 2.6 without a prompt?',
        answer: 'Yes—when you upload reference media or first/last frames, the prompt can stay empty. The <strong>Omni Reference Task</strong> selector (<strong>auto</strong> by default) tells the model how to treat your inputs; <strong>auto</strong> lets the model decide between reference, edit, or extend behavior.'
      },
      {
        question: 'Why can\'t I mix first/last frames with reference files?',
        answer: 'On Seedance 2.6, the frame inputs and the reference media groups are <strong>mutually exclusive</strong> at the API level. Choose frames for start/end-anchored generation, or references (images/videos/audios) for omni reference, edit, and extend tasks.'
      },
      {
        question: 'What resolutions and durations does Seedance 2.6 support?',
        answer: '<strong>720p / 1080p / 4K</strong>—there is no 480p tier on 2.6. Duration runs <strong>4–30 seconds</strong> on a continuous slider, and the <code>adaptive</code> aspect ratio (plus 1:1 through 9:16/21:9) is available.'
      },
      {
        question: 'How is Seedance 2.6 billed?',
        answer: 'A <strong>per-second</strong> rate matched by resolution tier (720p / 1080p / 4K) and by whether reference videos are attached. With reference videos, credits multiply by <strong>ceil(reference video duration) + output duration</strong>; the exact total shows on the Generate button before you submit.'
      }
    ]
  },
  commonFaq: [
    {
      question: 'Do I need a local GPU for Seedance 2.6?',
      answer: 'No—Seedance 2.6 runs in the cloud on FuseAITools. Upload reference URLs in the browser; credits are charged per successful generation.'
    },
    {
      question: 'How do I try Seedance 2.6 on FuseAITools?',
      answer: 'Open this workflow and generate. New users receive <strong>10 free credits</strong> on sign-up—see <a href="/pricing" class="seo-pricing-link">pricing</a> for credit packs and member rates.'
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
      title: '👑 Seedance 2.6 on FuseAITools',
      html: 'Seedance 2.6 on <a href="/" class="seo-inline-link">FuseAITools</a> is the top of the Seedance 2 family: <strong>4K-capable</strong> multimodal video with the largest reference budget (<strong>≤30 images, ≤10 videos, ≤10 audios</strong>), an optional prompt, explicit <strong>reference / edit / extend</strong> task types, and <strong>MP4 or MOV</strong> delivery. Billing stays per second, matched to the resolution tier. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Seedance 2.6 Core Features',
      items: [
        {
          icon: '📺',
          title: '4K Output',
          description: '<strong>720p / 1080p / 4K</strong>—the highest resolution tier in the Seedance family, billed per second by quality.'
        },
        {
          icon: '🗂️',
          title: 'Expanded References',
          description: 'Up to <strong>30 reference images, 10 videos and 10 audios</strong> (each 2–30s, ≤30s combined)—3–10× the previous family budget.'
        },
        {
          icon: '🔀',
          title: 'Omni Reference Tasks',
          description: 'Explicit <strong>auto / reference / edit / extend</strong> task types let one entry point cover style transfer, local edits and continuation.'
        },
        {
          icon: '✍️',
          title: 'Optional Prompt',
          description: 'When reference media carries the intent, the <strong>prompt becomes optional</strong> (up to 20,480 characters when used).'
        },
        {
          icon: '🎬',
          title: 'MP4 / MOV & Last Frame',
          description: 'Choose the <strong>output container</strong> for your editing pipeline and optionally receive the <strong>final frame as JPEG</strong> to chain the next clip.'
        }
      ]
    },
    {
      type: 'badges',
      id: 'scenarios-heading',
      title: '🎯 Built for These Scenarios',
      items: [
        '4K hero shots and keyframes',
        'Video edit / extend pipelines',
        'Large reference boards (≤30 images)',
        'Editing-suite delivery (MOV)',
        'Chain-shot storytelling via last frame'
      ]
    },
    {
      type: 'table',
      id: 'compare-heading',
      title: '📊 Seedance 2 Family Comparison',
      ariaLabel: 'Seedance 2 vs 2.5 vs 2.6',
      headers: ['Dimension', 'Seedance 2', 'Seedance 2.5', 'Seedance 2.6'],
      rows: [
        ['Model', '<code>seedance-2</code>', '<code>seedance-2-5</code>', '<code>seedance-2-6</code>'],
        [
          'Resolution',
          '<strong>480p–4K</strong>',
          '<strong>480p / 720p / 1080p / 4K</strong>',
          '<strong>720p / 1080p / 4K</strong>'
        ],
        ['Duration', '<strong>4–15s</strong> slider', '<strong>4–30s</strong> slider', '<strong>4–30s</strong> slider'],
        ['Reference media', '≤9 img / ≤5 vid / ≤3 aud', '≤9 img / ≤3 vid / ≤3 aud', '<strong>≤30 img / ≤10 vid / ≤10 aud</strong>'],
        ['Prompt', 'Required, ≤20,000', 'Required, ≤20,000', '<strong>Optional</strong>, ≤20,480'],
        ['Task types', 'Generation only', 'Generation only', '<strong>auto / reference / edit / extend</strong>'],
        ['Output', 'MP4', 'MP4', '<strong>MP4 / MOV</strong> + optional last frame JPEG'],
        ['Pricing', 'Per-second credits', 'Per-second credits', 'Per-second credits']
      ]
    },
    {
      type: 'faq',
      id: 'faq-heading',
      title: '❓ FAQ (Seedance 2.6)'
    },
    {
      type: 'table',
      id: 'tech-heading',
      title: '⚙️ Seedance 2.6 Technical Specs',
      ariaLabel: 'Seedance 2.6 capabilities',
      headers: ['Workflow', 'Prompt', 'References', 'Duration', 'Resolution / ratio'],
      rows: [
        [
          '<strong>Seedance 2.6</strong>',
          'Optional, ≤20,480 chars',
          'First/last frame XOR ≤30 images / ≤10 videos / ≤10 audios',
          '4–30s (slider)',
          '720p/1080p/4K; 1:1–21:9 + adaptive'
        ]
      ],
      lead: 'Parameters below match the FuseAITools Seedance form and API (<code>seedance-2-6</code>).',
      note: 'Frame inputs and reference media are <strong>mutually exclusive</strong>. <strong>Omni Reference Task</strong> applies only with reference media. Output as <strong>MP4 or MOV</strong>; optional <strong>last-frame JPEG</strong>. When reference videos are uploaded, credits bill per second including rounded-up reference duration plus output length.'
    }
  ],
  tips: [
    {
      pricing: true,
      html: '💳 New users get <strong>10 free credits</strong> on sign-up. <a href="/pricing" class="seo-pricing-link">View pricing</a> for subscription discounts and credit top-ups.'
    },
    {
      pricing: false,
      html: '🎞️ Budgeting a draft pass? <a href="/home/seedance/v2-5" class="seo-inline-link">Seedance 2.5 →</a> now also renders 4K, while 480p/720p tiers keep per-second costs low before you upscale on 2.6.'
    }
  ]
}
