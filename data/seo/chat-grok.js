/**
 * Grok Chat 通道 SEO 内容数据
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：ChatGrokSeoContent.vue）
 * 事实源：pages/home/grok-chat/generate.vue、ChatInterface.vue CHAT_CHANNELS、docs/PRICING_MAPPING.md「### 26. Chat 通道」
 */
export default {
  component: 'ChatGrokSeoContent',
  rootId: 'chat-grok-section',
  rootClass: 'chat-seo',
  meta: {
    name: 'Grok chat on FuseAITools',
    category: 'ChatApplication',
    description:
      'xAI Grok chat on FuseAITools—three Grok 4 tiers on the OpenAI Responses protocol with switchable deep thinking, document and image input, and a direct answering style. Flat per-1M-token pricing (249 / 741 credits). 10 free credits on sign-up.'
  },
  badge: '💬 Grok chat · 3 tiers · One flat rate',

  introByPath: {
    '/home/grok-chat/generate': {
      title: '⭐ Grok Chat',
      lead: 'Chat with the <strong>Grok 4 series</strong> from xAI—three tiers on the <strong>OpenAI Responses protocol</strong>, built around real-time context, a <strong>direct answering style</strong>, and strong science and coding reasoning, with switchable deep thinking and document or image input. All three tiers share one price: <strong>249 credits</strong> prompt / <strong>741 credits</strong> completion per 1M tokens.'
    }
  },

  definitionByPath: {
    '/home/grok-chat/generate': {
      title: 'What is Grok chat on FuseAITools?',
      body: '<strong>Grok chat</strong> on FuseAITools is a streaming conversation workspace for xAI conversational models. Grok is built for real-time conversation and current events, answers in a direct style, and handles long-context reasoning on science, coding, and document questions—served here through an OpenAI Responses-compatible protocol with explicit deep thinking control.'
    }
  },

  faqByPath: {
    '/home/grok-chat/generate': [
      {
        question: 'How much does Grok chat cost on FuseAITools?',
        answer:
          'All three online Grok 4 tiers share one flat rate: <strong>249 credits per 1M prompt tokens</strong> and <strong>741 credits per 1M completion tokens</strong>—pick a tier for capability, not for price.'
      },
      {
        question: 'What protocol does the Grok chat channel run on?',
        answer:
          'The Grok 4 series on FuseAITools runs on the <strong>OpenAI Responses protocol</strong>, streaming replies with switchable deep thinking and taking <strong>documents and images as input</strong>.'
      },
      {
        question: 'Is Grok good for current events and technical questions?',
        answer:
          'Grok is <strong>built for real-time conversation</strong> and strong on current events, science, and coding, with a direct answering style and long-context reasoning—well suited to questions where a hedged, generic answer is useless.'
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
      question: 'How do I try Grok chat on FuseAITools?',
      answer:
        'Open the <strong>Grok Chat</strong> page, pick a tier, type a message, and send. Credits are deducted from your balance by actual token usage; the pricing page lists subscription discounts and credit top-ups.'
    }
  ],

  sections: [
    { type: 'intro' },
    { type: 'definition' },
    {
      type: 'prose',
      id: 'positioning-heading',
      title: '💬 Grok on FuseAITools',
      html: 'Grok on <a href="/" class="seo-inline-link">FuseAITools</a> is the direct-answer channel: use it when you want an opinionated reply on current events, science, or code rather than a careful non-answer. Three Grok 4 tiers at one flat rate make capability the only decision, and the <strong>deep thinking switch</strong> adds reasoning depth on request. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Grok Chat Core Features',
      items: [
        { icon: '⚡', title: 'Real-Time Focus', description: 'A model family built around current events and live context.' },
        { icon: '🎯', title: 'Direct Style', description: 'Straight answers with long-context reasoning on science and coding.' },
        { icon: '🧠', title: 'Deep Thinking Toggle', description: 'Switch extra reasoning on per message; channel default tier is medium.' },
        { icon: '📎', title: 'Documents + Images', description: 'Attach files as input alongside the prompt.' },
        { icon: '🔌', title: 'Responses Protocol', description: 'Served on the <strong>OpenAI Responses</strong>-compatible streaming protocol.' },
        { icon: '💳', title: 'Flat Rate Tiers', description: 'All three tiers bill <strong>249 / 741 credits per 1M tokens</strong>.' }
      ]
    },
    { type: 'faq', id: 'faq-heading', title: '❓ FAQ (Grok Chat)' }
  ],

  tips: [
    {
      pricing: true,
      html: '💳 Chat is billed <strong>per 1M tokens</strong> at one flat rate on this channel (249 credits prompt / 741 credits completion, all three tiers). New users get <strong>10 free credits</strong> on sign-up. <a href="/pricing" class="seo-pricing-link">View pricing</a> for subscription discounts and credit top-ups.'
    },
    {
      pricing: false,
      html: '🖼️ Same brand for media? Grok also powers stills and video in the <a href="/home/grok" class="seo-inline-link">Grok Imagine</a> tools—text-to-image, reference edits, and billed-per-second video.'
    }
  ],

  watchPathIncludes: '/home/grok-chat/generate'
}
