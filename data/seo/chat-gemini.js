/**
 * Gemini chat 通道 SEO 内容数据
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：ChatGeminiSeoContent.vue）
 * 事实源：pages/home/gemini/generate.vue、ChatInterface.vue CHAT_CHANNELS、docs/PRICING_MAPPING.md「### 26. Chat 通道」
 */
export default {
  component: 'ChatGeminiSeoContent',
  rootId: 'chat-gemini-section',
  rootClass: 'chat-seo',
  meta: {
    name: 'Gemini chat on FuseAITools',
    category: 'ChatApplication',
    description:
      'Google Gemini chat on FuseAITools—three online models with native multimodal understanding, tool use, web search grounding, and switchable deep thinking. Billed per 1M tokens (72 to 1,236 credits). 10 free credits on sign-up.'
  },
  badge: '💬 Gemini chat · 3 online models · Multimodal · Web search',

  introByPath: {
    '/home/gemini/generate': {
      title: '⭐ Gemini Chat',
      lead: 'Chat with Google Gemini—<strong>three online models</strong> (two flash tiers and the <strong>gemini-4-argon</strong> flagship) in one streaming workspace with <strong>native multimodal understanding</strong>, <strong>per-message web search</strong>, and deep reasoning that defaults to the <strong>high tier</strong>. Billing is <strong>per 1M tokens</strong>: prompt from <strong>72 credits</strong>, completion up to <strong>1,236 credits</strong>.'
    }
  },

  definitionByPath: {
    '/home/gemini/generate': {
      title: 'What is Gemini chat on FuseAITools?',
      body: '<strong>Gemini chat</strong> on FuseAITools is a token-billed conversation workspace for Google Gemini models. Gemini brings text, image, audio, and video into one architecture, supports tool use and multi-step reasoning under user oversight, and adds a web search toggle for grounded answers—suited to chat, coding, research, and any task that benefits from tools.'
    }
  },

  faqByPath: {
    '/home/gemini/generate': [
      {
        question: 'Which Gemini models are online on FuseAITools?',
        answer:
          '<strong>Three tiers</strong>: two <strong>flash</strong> models for fast, low-cost turns (prompt from <strong>72 credits per 1M tokens</strong>) and the flagship <strong>gemini-4-argon</strong> for maximum quality (completion up to <strong>1,236 credits per 1M tokens</strong>).'
      },
      {
        question: 'What does native multimodal mean for chat?',
        answer:
          'Gemini was built with <strong>text, image, audio, and video understood in one architecture</strong> instead of bolted-on vision—so mixed prompts that attach images or documents alongside a question are read as a single context, and tool use (Search, Maps, code execution) plus multi-step reasoning runs under user oversight.'
      },
      {
        question: 'Is deep thinking on by default for Gemini chat?',
        answer:
          'The Gemini channel defaults to the <strong>high reasoning tier</strong> when the deep thinking switch is left untouched. Turn the switch on or off explicitly to force the reasoning level for a reply.'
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
      question: 'How do I try Gemini chat on FuseAITools?',
      answer:
        'Open the <strong>Gemini</strong> page, pick a model, type a message, and send. Credits are deducted from your balance by actual token usage; the pricing page lists subscription discounts and credit top-ups.'
    }
  ],

  sections: [
    { type: 'intro' },
    { type: 'definition' },
    {
      type: 'prose',
      id: 'positioning-heading',
      title: '💬 Gemini on FuseAITools',
      html: 'Gemini on <a href="/" class="seo-inline-link">FuseAITools</a> is the agentic pick: context-heavy planning, supervised multi-step actions, and answers you can ground with the <strong>web search toggle</strong> in one click. Use a flash tier for high-volume research loops and <strong>gemini-4-argon</strong> when the answer has to hold up. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Gemini Chat Core Features',
      items: [
        { icon: '🧬', title: 'Native Multimodal', description: 'Text, image, audio, and video understood in <strong>one architecture</strong>.' },
        { icon: '🔎', title: 'Web Search Toggle', description: 'Ground a single message in live results when freshness matters.' },
        { icon: '🛠️', title: 'Tool Use', description: 'Search, Maps, and code-execution style steps under user oversight.' },
        { icon: '🧠', title: 'Deep Reasoning', description: 'Multi-step planning with the channel defaulting to the <strong>high tier</strong>.' },
        { icon: '🗂️', title: '3 Online Models', description: 'Two flash tiers plus the gemini-4-argon flagship in one dropdown.' },
        { icon: '⚡', title: 'Token Billing', description: 'From <strong>72 credits</strong> per 1M prompt tokens on flash tiers.' }
      ]
    },
    { type: 'faq', id: 'faq-heading', title: '❓ FAQ (Gemini Chat)' }
  ],

  tips: [
    {
      pricing: true,
      html: '💳 Chat is billed <strong>per 1M tokens</strong> on this channel (72 credits prompt → 1,236 credits completion across the three tiers). New users get <strong>10 free credits</strong> on sign-up. <a href="/pricing" class="seo-pricing-link">View pricing</a> for subscription discounts and credit top-ups.'
    },
    {
      pricing: false,
      html: '🎬 Need visuals from the same provider? Generate frames with <a href="/home/nano-banana" class="seo-inline-link">Nano Banana</a> or <a href="/home/imagen4" class="seo-inline-link">Imagen 4</a>, and video with <a href="/home/veo3/text-to-video" class="seo-inline-link">Veo 3.1</a>.'
    }
  ],

  watchPathIncludes: '/home/gemini/generate'
}
