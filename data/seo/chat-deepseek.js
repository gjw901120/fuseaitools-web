/**
 * DeepSeek chat 通道 SEO 内容数据
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：ChatDeepSeekSeoContent.vue）
 * 事实源：pages/home/deepseek/generate.vue、ChatInterface.vue CHAT_CHANNELS、docs/PRICING_MAPPING.md「### 26. Chat 通道」
 */
export default {
  component: 'ChatDeepSeekSeoContent',
  rootId: 'chat-deepseek-section',
  rootClass: 'chat-seo',
  meta: {
    name: 'DeepSeek chat on FuseAITools',
    category: 'ChatApplication',
    description:
      'DeepSeek chat on FuseAITools—deepseek-v4-1-flash for code intelligence in 80+ languages, debugging, and mathematical reasoning, with switchable deep thinking and file attachments. Billed per 1M tokens (39 / 147 credits). 10 free credits on sign-up.'
  },
  badge: '💬 DeepSeek chat · Code intelligence · Deep thinking',

  introByPath: {
    '/home/deepseek/generate': {
      title: '⭐ DeepSeek Chat',
      lead: 'Run <strong>deepseek-v4-1-flash</strong>—the DeepSeek flagship reasoning model—in a streaming chat workspace. Strong on <strong>multi-language programming (80+ languages)</strong>, debugging, and mathematical reasoning, with a <strong>deep thinking toggle</strong> and file attachments. Billing is <strong>per 1M tokens</strong>: <strong>39 credits</strong> prompt / <strong>147 credits</strong> completion.'
    }
  },

  definitionByPath: {
    '/home/deepseek/generate': {
      title: 'What is DeepSeek chat on FuseAITools?',
      body: '<strong>DeepSeek chat</strong> on FuseAITools is a token-billed conversation workspace powered by deepseek-v4-1-flash, an open, commercially friendly model that rivals top closed-source models on coding benchmarks. It excels at code generation and debugging across 80+ languages and long-context mathematical reasoning, and streams every reply in the browser.'
    }
  },

  faqByPath: {
    '/home/deepseek/generate': [
      {
        question: 'Which DeepSeek model is online on FuseAITools?',
        answer:
          'One tier is online: <strong>deepseek-v4-1-flash</strong>, priced at <strong>39 credits per 1M prompt tokens</strong> and <strong>147 credits per 1M completion tokens</strong>.'
      },
      {
        question: 'Is DeepSeek good for coding tasks?',
        answer:
          'Yes—DeepSeek is trained on massive code and text and <strong>excels at multi-language programming (80+ languages), debugging, and mathematical reasoning</strong>, rivaling top closed-source models on coding benchmarks while staying open and commercially friendly.'
      },
      {
        question: 'Does the DeepSeek channel support web search?',
        answer:
          'No. This channel answers from model knowledge plus whatever <strong>documents or images you attach</strong>. For live web grounding, use the <a href="/home/gpt/generate" class="seo-inline-link">GPT</a> or <a href="/home/gemini/generate" class="seo-inline-link">Gemini</a> channel, which expose a web search toggle.'
      }
    ]
  },

  commonFaq: [
    {
      question: 'Do I need a GPU or any installation to chat on FuseAITools?',
      answer:
        'No. Every model runs <strong>in your browser</strong> on FuseAITools cloud infrastructure—no GPU, no install, no local configuration. New users get <strong>10 free credits</strong> on sign-up.'
    },
    {
      question: 'How do I try DeepSeek chat on FuseAITools?',
      answer:
        'Open the <strong>DeepSeek</strong> page, type a message, and send. Credits are deducted from your balance by actual token usage; the pricing page lists subscription discounts and credit top-ups.'
    }
  ],

  sections: [
    { type: 'intro' },
    { type: 'definition' },
    {
      type: 'prose',
      id: 'positioning-heading',
      title: '💬 DeepSeek on FuseAITools',
      html: 'DeepSeek on <a href="/" class="seo-inline-link">FuseAITools</a> is the value pick for <strong>code-heavy conversation</strong>: paste a stack trace or a half-written function and let deepseek-v4-1-flash reason through it at one of the lowest token rates on the platform. Turn on <strong>deep thinking</strong> for harder math and architecture questions. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ DeepSeek Chat Core Features',
      items: [
        { icon: '🧑‍💻', title: 'Code Intelligence', description: 'Trained on massive code and text—generation, review, and refactoring across <strong>80+ languages</strong>.' },
        { icon: '🐞', title: 'Debugging', description: 'Paste traces and logs; the model reasons about root cause and fix in one pass.' },
        { icon: '🧮', title: 'Mathematical Reasoning', description: 'Strong step-by-step math, with a <strong>deep thinking toggle</strong> for harder problems.' },
        { icon: '📎', title: 'Files as Context', description: 'Attach documents or images alongside the prompt.' },
        { icon: '⚡', title: 'Low Token Billing', description: '<strong>39 / 147 credits per 1M tokens</strong> (prompt / completion)—open and commercially friendly.' }
      ]
    },
    { type: 'faq', id: 'faq-heading', title: '❓ FAQ (DeepSeek Chat)' }
  ],

  tips: [
    {
      pricing: true,
      html: '💳 Chat is billed <strong>per 1M tokens</strong> on this channel (39 credits prompt / 147 credits completion). New users get <strong>10 free credits</strong> on sign-up. <a href="/pricing" class="seo-pricing-link">View pricing</a> for subscription discounts and credit top-ups.'
    },
    {
      pricing: false,
      html: '🤖 Want a different engine? The same workspace runs <a href="/home/gpt/generate" class="seo-inline-link">GPT</a>, <a href="/home/claude/generate" class="seo-inline-link">Claude</a>, <a href="/home/gemini/generate" class="seo-inline-link">Gemini</a>, <a href="/home/grok-chat/generate" class="seo-inline-link">Grok Chat</a>, and <a href="/home/kimi/generate" class="seo-inline-link">Kimi</a>.'
    }
  ],

  watchPathIncludes: '/home/deepseek/generate'
}
