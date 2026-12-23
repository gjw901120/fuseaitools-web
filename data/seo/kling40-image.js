/**
 * Kling 4.0 Image SEO 内容数据（文生图 / 图生图 / 主体引用合一）
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：Kling40ImageSeoContent.vue）
 */
export default {
  component: 'Kling40ImageSeoContent',
  rootId: 'kling-4-0-image-section',
  rootClass: 'kling-seo',
  meta: {
    name: 'Kling 4.0 Image on FuseAITools',
    category: 'MultimediaApplication',
    description: 'Kling 4.0 Image on FuseAITools—one entry for text-to-image, image-to-image and subject referencing: prompts up to 20000 chars, up to 10 references or subjects, 2K/4K/8K output, series mode and 1–10 images billed per image.'
  },
  badge: '🖼️ Kling 4.0 Image · One Entry · Up to 8K · Series Mode',
  introByPath: {
    '/home/kling/4-0-image': {
      title: '🖼️ Kling 4.0 Image',
      lead: 'One unified entry for <strong>text to image, image to image and subject referencing</strong>: write up to <strong>20000 characters</strong>, attach up to <strong>10 reference images</strong> (<code>@image_1, @image_2, …</code>) or reusable <strong>subjects</strong> (<code>@name</code>), pick <strong>2K / 4K / 8K</strong> and generate <strong>1–10 images</strong> at once—<strong>series mode</strong> keeps them coherent. Credits bill as a <strong>per-image rate × count</strong>.'
    }
  },
  definitionByPath: {
    '/home/kling/4-0-image': {
      title: 'What is Kling 4.0 Image?',
      body: '<strong>Kling 4.0 Image</strong> on FuseAITools (<code>kling-4-0-image</code>) is Kuaishou\'s unified image generation and editing model: a required <strong>prompt</strong> (≤20000), optional <strong>imageUrls</strong> and <strong>elements</strong> (subjects created for the task, together ≤10), <strong>resolution</strong> (2k / 4k / 8k) and <strong>count</strong> (1–10) as the two billing dimensions, plus <strong>mode</strong> (default or series) and an <strong>aspect ratio</strong> that defaults to auto. No references means pure text-to-image; add them and it becomes image-to-image or subject-driven composition.'
    }
  },
  faqByPath: {
    '/home/kling/4-0-image': [
      {
        question: 'How is Kling 4.0 Image priced?',
        answer: 'As a <strong>per-image rate × number of images</strong>. The rate tier follows <strong>resolution</strong> (2k / 4k / 8k); aspect ratio, mode and subject count never multiply the bill. The total shows on the Generate button before you pay.'
      },
      {
        question: 'What is the difference between default and series mode?',
        answer: '<strong>Default</strong> generates independent images (1–9). <strong>Series</strong> produces a coherent set—same characters, style and scene across frames—and requires <strong>2–10</strong> images.'
      },
      {
        question: 'How do I reference uploaded images or subjects in the prompt?',
        answer: 'Uploaded references are addressed as <code>@image_1</code>, <code>@image_2</code>… in upload order; subjects you create in the task are addressed by their <strong>@name</strong>. Reference images and subjects together cannot exceed <strong>10</strong> items.'
      }
    ]
  },
  commonFaq: [
    {
      question: 'Do I need a local GPU for Kling 4.0 Image?',
      answer: 'No—Kling 4.0 Image runs in the cloud on FuseAITools; credits are charged per successful generation.'
    },
    {
      question: 'Can Kling 4.0 Image output transparent or edited images?',
      answer: 'Kling 4.0 Image focuses on generation and reference-driven composition. For cut-outs and layered editing, pair it with <a href="/home/nano-banana/nano-banana-3-segment" class="seo-inline-link">Nano Banana 3 Segment</a>, or upscale finished stills with <a href="/home/nano-banana/nano-banana-3-upscale" class="seo-inline-link">Nano Banana 3 Upscale</a>.'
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
      title: '🖼️ Kling 4.0 Image on FuseAITools',
      html: '<strong>Kling 4.0 Image</strong> on <a href="/" class="seo-inline-link">FuseAITools</a> collapses three workflows into one entry: pure <strong>text-to-image</strong> (no media attached), <strong>image-to-image</strong> (up to 10 references) and <strong>subject referencing</strong> (reusable characters or products defined by name and images). Prompts stretch to <strong>20000 characters</strong>, resolution reaches <strong>8K</strong>, and <strong>series mode</strong> outputs 2–10 coherent frames for storyboards and product sets in a single job. Billing stays predictable—a <strong>per-image rate by resolution tier multiplied by the count</strong>. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Kling 4.0 Image Core Features',
      items: [
        {
          icon: '🔀',
          title: 'One Unified Entry',
          description: 'Text-to-image, image-to-image and editing share a single form—add references or leave them empty.'
        },
        {
          icon: '✍️',
          title: '20000-Char Prompts',
          description: 'Long-form scene direction with <strong>@image_N</strong> and <strong>@subject</strong> anchors in the text.'
        },
        {
          icon: '🧑‍🎨',
          title: 'Subject Elements',
          description: 'Create up to <strong>10 reusable subjects</strong> per task (with reference images ≤10 total) and reference them by <strong>@name</strong>.'
        },
        {
          icon: '🔢',
          title: 'Series Mode',
          description: 'Coherent multi-image sets of <strong>2–10 frames</strong>—characters and style stay consistent across the batch.'
        },
        {
          icon: '📐',
          title: 'Up to 8K',
          description: 'Three resolution tiers—<strong>2k / 4k / 8k</strong>—plus 8 fixed aspect ratios or fully automatic framing.'
        },
        {
          icon: '💸',
          title: 'Per-Image Billing',
          description: 'Total = <strong>per-image rate × count</strong>. Mode, aspect ratio and subject count never change the unit price.'
        }
      ]
    },
    {
      type: 'badges',
      id: 'scenarios-heading',
      title: '🎯 Built for These Scenarios',
      items: [
        'Storyboard frames in one series job',
        'Character-consistent illustration sets',
        'Product shots on referenced subjects',
        '8K hero stills from long prompts',
        'Reference-guided restyling'
      ]
    },
    {
      type: 'table',
      id: 'tech-heading',
      title: '⚙️ Kling 4.0 Image Technical Specs',
      ariaLabel: 'Kling 4.0 Image parameters',
      headers: ['Parameter', 'Values', 'Billing?'],
      rows: [
        ['<strong>prompt</strong>', 'Required, up to 20000 chars; @image_N / @subject anchors', 'No'],
        ['<strong>imageUrls</strong>', '0–10 references (with subjects, total ≤10)', 'No'],
        ['<strong>elements</strong>', '0–10 subjects created in-task, referenced by @name', 'No'],
        ['<strong>resolution</strong>', '2k / 4k / 8k (default 2k)', '<strong>Yes — per-image rate tier</strong>'],
        ['<strong>count</strong>', 'default: 1–9; series: 2–10', '<strong>Yes — multiplier</strong>'],
        ['<strong>mode</strong>', 'default / series', 'No'],
        ['<strong>aspectRatio</strong>', 'auto + 9:16, 2:3, 3:4, 1:1, 4:3, 3:2, 16:9, 21:9', 'No']
      ],
      lead: 'Parameters match the FuseAITools Kling form and the <code>kling-4-0-image</code> API.',
      note: 'The backend validates both constraints the form mirrors: references + subjects ≤10, and count 2–10 whenever mode is <code>series</code>.'
    },
    {
      type: 'table',
      id: 'compare-heading',
      title: '📊 Kling 4.0 Image vs Other AI Image Lanes',
      ariaLabel: 'Kling 4.0 Image compared with sibling image models',
      headers: ['Dimension', 'Kling 4.0 Image', 'Nano Banana 3', 'Seedream 5.5'],
      rows: [
        ['<strong>Prompt limit</strong>', '<strong>20000</strong>', '20000', '5000'],
        ['<strong>Max resolution</strong>', '<strong>8k</strong>', '8K', '3K (text/image)'],
        ['<strong>References</strong>', '≤10 images + ≤10 subjects (≤10 total)', '≤14 images + mask + video', '≤10 images'],
        ['<strong>Batch output</strong>', '<strong>1–10, series mode</strong>', '1 per job', '1 per job'],
        ['<strong>Billing</strong>', 'Per-image rate × count', 'Flat per job by resolution', 'Flat per job by resolution'],
        ['<strong>Best for</strong>', '<strong>Coherent sets & subject consistency</strong>', 'Editing, layers, cut-outs', 'Fast commercial stills']
      ],
      lead: 'All three run on FuseAITools credits with the price shown before you generate.',
      note: 'Pick <strong>Kling 4.0 Image</strong> when characters or products must repeat across a batch; pick <a href="/home/nano-banana/nano-banana-3" class="seo-inline-link">Nano Banana 3</a> for edit-style control (masks, layers, transparent backgrounds).'
    },
    {
      type: 'faq',
      id: 'faq-heading',
      title: '❓ FAQ (Kling 4.0 Image)'
    },
    {
      type: 'workflows',
      id: 'workflows-heading',
      title: 'Kling 4.0 — Image and Video Workflows',
      lead: 'The 4.0 family covers stills and motion:',
      items: [
        {
          name: 'Kling 4.0 Image',
          title: '4.0 Image',
          description: 'Text / image / subject input in one entry—up to 8K, 1–10 images, series mode.',
          path: '/home/kling/4-0-image',
          icon: 'fas fa-image'
        },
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
      html: '🎬 Finished a set? Move the best frames into video with <a href="/home/kling/4-0-keyframe-to-video" class="seo-inline-link">Kling 4.0 Keyframe to Video</a> or <a href="/home/kling/4-0-reference-to-video" class="seo-inline-link">4.0 Reference to Video</a>—billed per second up to 4K HDR.'
    },
    {
      pricing: false,
      html: '✂️ Need masks, cut-outs or layered PNGs instead of a batch? Try <a href="/home/nano-banana/nano-banana-3" class="seo-inline-link">Nano Banana 3</a>, <a href="/home/nano-banana/nano-banana-3-segment" class="seo-inline-link">3 Segment</a> and <a href="/home/nano-banana/nano-banana-3-layer-decomposition" class="seo-inline-link">3 Layer Decomposition</a>.'
    }
  ],
  watchPathIncludes: '/home/kling/4-0-image'
}
