/**
 * Seedream 5.5 SEO 内容数据
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：Seedream55SeoContent.vue）
 */
export default {
  component: 'Seedream55SeoContent',
  rootId: 'seedream-5-5-section',
  rootClass: 'seedream-seo',
  meta: {
    name: 'Seedream 5.5 on FuseAITools',
    category: 'MultimediaApplication',
    description: 'Seedream 5.5 text-to-image, image-to-image and layer decomposition on FuseAITools—ByteDance\'s latest image tier with 5000-char prompts, 8 aspect ratios, background control, up to 10 reference images and editable PNG layers. Billed by resolution (up to 3K on generation, 1K–2K for layers).'
  },
  badge: '🌟 Seedream 5.5 · ByteDance Latest Tier · Three Workflows',
  introByPath: {
    '/home/seedream/5-5-text-to-image': {
      title: '🌟 Seedream 5.5 Text to Image',
      lead: 'Generate from a <strong>5–5000 character</strong> prompt across <strong>8 aspect ratios</strong>, choose <strong>1K, 1.5K, 2K or 3K</strong>—priced by resolution (2K and 3K step up)—and control the <strong>background</strong> (auto / transparent / opaque). Export PNG or JPEG.'
    },
    '/home/seedream/5-5-image-to-image': {
      title: '🪄 Seedream 5.5 Image to Image',
      lead: 'Upload <strong>1 to 10 images</strong> (JPEG, PNG or WebP, each ≤10MB) plus a prompt up to <strong>5000 characters</strong> to restyle, combine or correct them. Aspect ratio is optional here and supports <strong>auto</strong>; resolution still drives the price—<strong>up to 3K</strong>.'
    },
    '/home/seedream/5-5-layer-decomposition': {
      title: '🧩 Seedream 5.5 Layer Decomposition',
      lead: 'Send <strong>one source image</strong> and get back a base plus <strong>separated PNG layers</strong>. The prompt is optional (≤2000 chars, with <strong>&lt;bbox&gt;x1 y1 x2 y2&lt;/bbox&gt;</strong> targeting), you can cap output with <strong>Max Images</strong> (2–100) and toggle <strong>text recognition</strong>.'
    }
  },
  definitionByPath: {
    '/home/seedream/5-5-text-to-image': {
      title: 'What is Seedream 5.5 Text to Image?',
      body: '<strong>Seedream 5.5 Text to Image</strong> on FuseAITools (<code>seedream-5-5-text-to-image</code>) is ByteDance\'s latest image generator: required <strong>prompt</strong> (5–5000), <strong>aspectRatio</strong> (1:1, 4:3, 3:4, 16:9, 9:16, 2:3, 3:2, 21:9) and <strong>resolution</strong> (<strong>1K / 1.5K / 2K / 3K</strong> — the billing dimension, 1K and 1.5K equal while 2K and 3K step up), with optional <strong>outputFormat</strong> (png / jpeg) and <strong>background</strong> (auto / transparent / opaque).'
    },
    '/home/seedream/5-5-image-to-image': {
      title: 'What is Seedream 5.5 Image to Image?',
      body: '<strong>Seedream 5.5 Image to Image</strong> on FuseAITools (<code>seedream-5-5-image-to-image</code>) edits or composes <strong>1–10 uploaded images</strong> (each ≤10MB) with a 5–5000 character prompt. <strong>resolution</strong> is required and drives pricing (<strong>1K–3K</strong>); <strong>aspectRatio</strong> is optional and additionally accepts <strong>auto</strong>.'
    },
    '/home/seedream/5-5-layer-decomposition': {
      title: 'What is Seedream 5.5 Layer Decomposition?',
      body: '<strong>Seedream 5.5 Layer Decomposition</strong> on FuseAITools (<code>seedream-5-5-layer-decomposition</code>) separates one image into reusable layers. Required: <strong>one imageUrl</strong> (JPEG/PNG/WebP ≤10MB) and a <strong>resolution</strong> of 1K / 1.5K / 2K. Optional <strong>prompt</strong> (≤2000, with &lt;bbox&gt;), <strong>maxImages</strong> (2–100) and <strong>textRecognition</strong>. Layers are always PNG.'
    }
  },
  faqByPath: {
    '/home/seedream/5-5-text-to-image': [
      {
        question: 'How is Seedream 5.5 priced?',
        answer: 'By <strong>resolution</strong>: <strong>1K and 1.5K share one credit price, and 2K and 3K step up</strong> (3K is available on text-to-image and image-to-image; layer decomposition tops out at 2K). Resolution is a required field so the billing rule is matched explicitly—FuseAITools never defaults it silently.'
      },
      {
        question: 'Can Seedream 5.5 produce transparent backgrounds?',
        answer: 'Yes—set <strong>background</strong> to <code>transparent</code>. Transparent output requires <strong>PNG</strong>, so the option is disabled when the output format is JPEG.'
      }
    ],
    '/home/seedream/5-5-image-to-image': [
      {
        question: 'How many references can Seedream 5.5 image-to-image take?',
        answer: '<strong>1 to 10</strong> images (JPEG, PNG, WebP), each up to <strong>10MB</strong>—matching the same 10-image capacity as 5 Pro and 5 Flash.'
      },
      {
        question: 'Is aspect ratio required on 5.5 image-to-image?',
        answer: 'No—it is optional and additionally supports <code>auto</code>, letting the model decide framing from your inputs. Resolution, however, is always required.'
      }
    ],
    '/home/seedream/5-5-layer-decomposition': [
      {
        question: 'Do I have to write a prompt for layer decomposition?',
        answer: 'No—the prompt is optional (≤2000 chars). Leave it empty and the model detects the main elements itself; add one with <strong>&lt;bbox&gt;</strong> coordinates when you need a specific region extracted.'
      },
      {
        question: 'What do Max Images and Text Recognition do?',
        answer: '<strong>Max Images</strong> caps the total output (base + layers) between 2 and 100, defaulting to the provider\'s 30. <strong>Text Recognition</strong> makes the model detect and preserve text embedded inside layers.'
      }
    ]
  },
  commonFaq: [
    {
      question: 'Do I need a local GPU for Seedream 5.5?',
      answer: 'No—Seedream 5.5 runs in the cloud on FuseAITools; credits are charged per successful generation.'
    },
    {
      question: 'How is Seedream 5.5 priced on FuseAITools?',
      answer: 'Pricing is matched by <strong>resolution</strong>—<strong>1K and 1.5K share a price, while 2K and 3K cost more</strong> (3K on text-to-image and image-to-image; layers up to 2K)—shown on the Generate button. New users get <strong>10 free credits</strong>—see <a href="/pricing" class="seo-pricing-link">pricing</a>.'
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
      title: '🌟 Seedream 5.5 on FuseAITools',
      html: '<strong>Seedream 5.5</strong> on <a href="/" class="seo-inline-link">FuseAITools</a> is ByteDance\'s newest image tier: <strong>5000-character prompts</strong>, <strong>8 aspect ratios</strong>, a <strong>10-image reference capacity</strong> and <strong>layer decomposition</strong>—now with explicit <strong>background control</strong> (auto / transparent / opaque). Unlike 5 Flash\'s flat rate, 5.5 is <strong>billed by resolution</strong>: 1K and 1.5K share a price while 2K and 3K step up—generation and editing reach <strong>3K</strong>. Three workflows—text to image, image to image and layer decomposition—cover the full pipeline. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Seedream 5.5 Core Features',
      items: [
        {
          icon: '🌟',
          title: 'Latest ByteDance Tier',
          description: 'The newest Seedream generation, sitting above 5 Pro and 5 Flash in capability.'
        },
        {
          icon: '💸',
          title: 'Resolution-Based Billing',
          description: '<strong>1K / 1.5K share a price; 2K and 3K step up</strong>—generation reaches 3K, pay precisely for the detail you need.'
        },
        {
          icon: '✍️',
          title: '5000-Char Prompts',
          description: 'Required prompt of <strong>5 to 5000 characters</strong> on generation and editing.'
        },
        {
          icon: '🎨',
          title: 'Background Control',
          description: 'Pick <strong>auto, transparent or opaque</strong>—transparent output requires PNG.'
        },
        {
          icon: '🖼️',
          title: 'Up to 10 References',
          description: 'Composite or restyle <strong>1–10 images</strong> (JPEG/PNG/WebP, each ≤10MB).'
        },
        {
          icon: '🧩',
          title: 'Smarter Layers',
          description: 'Layer decomposition adds <strong>Max Images</strong> (2–100) and <strong>text recognition</strong>, with optional &lt;bbox&gt; targeting.'
        }
      ]
    },
    {
      type: 'badges',
      id: 'scenarios-heading',
      title: '🎯 Built for These Scenarios',
      items: [
        'Final hero assets at 3K',
        'Cost-controlled 1K/1.5K drafts',
        'Transparent-background cut-outs',
        'Multi-reference compositing',
        'Editable layer extraction with text'
      ]
    },
    {
      type: 'table',
      id: 'tech-heading',
      title: '⚙️ Seedream 5.5 Technical Specs',
      ariaLabel: 'Seedream 5.5 workflow capabilities',
      headers: ['Workflow', 'Input', 'Resolution (billing)', 'Key controls'],
      rows: [
        [
          '<strong>5.5 Text to Image</strong>',
          'Prompt 5–5000 chars',
          '<strong>1K / 1.5K / 2K / 3K — stepwise</strong>',
          '8 aspect ratios, background, PNG/JPEG, NSFW filter'
        ],
        [
          '<strong>5.5 Image to Image</strong>',
          '1–10 image URLs + prompt 5–5000',
          '<strong>1K / 1.5K / 2K / 3K — stepwise</strong>',
          'Optional aspect (incl. auto), background, PNG/JPEG; each ≤10MB'
        ],
        [
          '<strong>5.5 Layer Decomposition</strong>',
          'Exactly 1 source image + optional prompt ≤2000',
          '<strong>1K / 1.5K / 2K — 2K higher</strong>',
          '&lt;bbox&gt; targeting, Max Images 2–100, text recognition, layers always PNG'
        ]
      ],
      lead: 'Parameters match the FuseAITools Seedream form and API (<code>seedream-5-5-*</code> models).',
      note: 'Resolution is a <strong>required</strong> field—FuseAITools does not silently default it—and it is the pricing dimension. The transparent background option is only available with PNG output. Layer decomposition sources must be JPEG/PNG/WebP ≤10MB.'
    },
    {
      type: 'table',
      id: 'compare-heading',
      title: '📊 Seedream Generations Compared: 5 Lite · 5 Pro · 5 Flash · 5.5',
      ariaLabel: 'Seedream 5.5 compared across all model generations',
      headers: ['Dimension', '5 Lite', '5 Pro', '5 Flash', '5.5'],
      rows: [
        [
          '<strong>Positioning</strong>',
          'Multimodal workhorse',
          'Premium quality',
          'Speed-first lane',
          '<strong>Latest tier</strong>'
        ],
        ['<strong>Prompt limit</strong>', '2995 / 2996', '4–5000', '4–5000', '<strong>5–5000</strong>'],
        [
          '<strong>Resolution / billing</strong>',
          'Basic 2K / High 3K, by ratio + quality',
          '1K / 2K (layers 1K–2K)',
          '1K / 1.5K / 2K at one price',
          '<strong>1K / 1.5K / 2K / 3K, stepwise (layers ≤2K)</strong>'
        ],
        [
          '<strong>Reference images</strong>',
          '1–5, each ≤10MB',
          '1–10, each ≤30MB',
          '1–10, each ≤30MB',
          '<strong>1–10, each ≤10MB</strong>'
        ],
        ['<strong>Background control</strong>', '—', '—', '—', '<strong>auto / transparent / opaque</strong>'],
        ['<strong>Layer decomposition</strong>', '—', 'Yes', 'Yes', '<strong>Yes + Max Images / text</strong>'],
        ['<strong>Aspect ratios</strong>', '8 (1:1 → 21:9)', '8 (1:1 → 21:9)', '8 (1:1 → 21:9)', '<strong>8 + auto (i2i)</strong>'],
        [
          '<strong>Best for</strong>',
          'Routine 2K/3K stills',
          'Hero art and detail',
          'Bulk drafts at flat cost',
          '<strong>Latest quality with resolution billing</strong>'
        ]
      ],
      note: '5.5 is the newest tier: it adds <strong>background control</strong> and richer layer options while billing <strong>by resolution</strong> (1K and 1.5K equal, 2K and 3K stepping up on text and image generation)—reserve 5 Flash for flat-cost volume and 5.5 for the latest-quality finals.'
    },
    {
      type: 'faq',
      id: 'faq-heading',
      title: '❓ FAQ (Seedream 5.5)'
    },
    {
      type: 'workflows',
      id: 'workflows-heading',
      title: 'Seedream 5.5 — Three Workflows',
      lead: 'Choose the mode that matches your task:',
      items: [
        {
          name: 'Seedream 5.5 Text to Image',
          title: '5.5 Text to Image',
          description: 'Latest prompt-to-image—5000 chars, 8 ratios, background, 1K–3K.',
          path: '/home/seedream/5-5-text-to-image',
          icon: 'fas fa-star'
        },
        {
          name: 'Seedream 5.5 Image to Image',
          title: '5.5 Image to Image',
          description: 'Remix up to 10 references; optional aspect with auto support.',
          path: '/home/seedream/5-5-image-to-image',
          icon: 'fas fa-images'
        },
        {
          name: 'Seedream 5.5 Layer Decomposition',
          title: '5.5 Layer Decomposition',
          description: 'Layer splits with Max Images and text recognition.',
          path: '/home/seedream/5-5-layer-decomposition',
          icon: 'fas fa-object-group'
        }
      ]
    }
  ],
  tips: [
    {
      pricing: true,
      html: '💳 New users get <strong>10 free credits</strong> on sign-up. <a href="/pricing" class="seo-pricing-link">View pricing</a> for Seedream 5.5 costs per resolution.'
    },
    {
      pricing: false,
      html: '⚡ Want a flat resolution price for bulk drafts instead? <a href="/home/seedream/5-flash-text-to-image" class="seo-inline-link">Seedream 5 Flash</a> bills 1K, 1.5K and 2K at one credit cost.'
    },
    {
      pricing: false,
      html: '👑 Need premium 1K/2K finals? <a href="/home/seedream/5-pro-text-to-image" class="seo-inline-link">Seedream 5 Pro Text to Image</a>, <a href="/home/seedream/5-pro-image-to-image" class="seo-inline-link">5 Pro Image to Image</a> and <a href="/home/seedream/5-pro-layer-decomposition" class="seo-inline-link">5 Pro Layer Decomposition</a> remain available.'
    },
    {
      pricing: false,
      html: '🎬 <strong>ByteDance video companion — Seedance</strong> Draft stills here, then animate them with <a href="/home/seedance/v1-lite-image-to-video" class="seo-inline-link">Seedance v1 Lite Image to Video</a> or feed first/last frames into <a href="/home/seedance/v2" class="seo-inline-link">Seedance 2</a>.'
    }
  ],
  watchPathIncludes: '/home/seedream/5-5-'
}
