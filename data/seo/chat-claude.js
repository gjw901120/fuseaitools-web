/**
 * Claude chat 通道 SEO 内容数据
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：ChatClaudeSeoContent.vue）
 * 事实源：pages/home/claude/generate.vue、ChatInterface.vue CHAT_CHANNELS、docs/PRICING_MAPPING.md「### 26. Chat 通道」
 */
export default {
  component: 'ChatClaudeSeoContent',
  rootId: 'chat-claude-section',
  rootClass: 'chat-seo',
  meta: {
    name: 'Claude chat on FuseAITools',
    category: 'ChatApplication',
    description:
      'Anthropic Claude chat on FuseAITools—13 online models from claude-haiku-5-5 to claude-fable-5 for nuanced conversation, long documents, coding, and vision reads of PDFs, charts, and diagrams. Billed per 1M tokens (21 to 6,174 credits). 10 free credits on sign-up.'
  },
  badge: '💬 Claude chat · 13 online models · Long documents · Vision',

  introByPath: {
    '/home/claude/generate': {
      title: '⭐ Claude Chat',
      lead: 'Chat with the Anthropic Claude family—<strong>13 online models</strong> from the fast <strong>claude-haiku-5-5</strong> to the flagship <strong>claude-fable-5</strong>—built for <strong>nuanced conversation, long documents, coding, and multilingual dialogue</strong>, with vision for PDFs, charts, and diagrams. Billing is <strong>per 1M tokens</strong>: prompt from <strong>21 credits</strong>, completion up to <strong>6,174 credits</strong>.'
    }
  },

  definitionByPath: {
    '/home/claude/generate': {
      title: 'What is Claude chat on FuseAITools?',
      body: '<strong>Claude chat</strong> on FuseAITools is a streaming conversation workspace for Anthropic model families. Claude is built for helpful, accurate outputs over long context: multi-turn writing and analysis, coding support, vision input on uploaded PDFs, charts, and diagrams, and switchable deep thinking—all billed by the tokens a reply actually consumes.'
    }
  },

  faqByPath: {
    '/home/claude/generate': [
      {
        question: 'How many Claude models are online on FuseAITools?',
        answer:
          '<strong>13 Claude models</strong> span the channel—from <strong>claude-haiku-5-5</strong> (prompt from <strong>21 credits per 1M tokens</strong>) for fast, low-cost turns to <strong>claude-fable-5</strong> (completion up to <strong>6,174 credits per 1M tokens</strong>) for maximum quality.'
      },
      {
        question: 'Can Claude read long documents, PDFs, and charts?',
        answer:
          'Yes. Claude is tuned for <strong>long-context dialogue and document-heavy analysis</strong>; upload PDFs, DOCX, spreadsheets, or images and the selected model reads text, charts, and diagrams alongside your prompt.'
      },
      {
        question: 'Is web search available on the Claude channel?',
        answer:
          'Not right now—the web search entry is <strong>temporarily hidden during an upstream outage window</strong> on this channel. For live-grounded answers meanwhile, use the <a href="/home/gpt/generate" class="seo-inline-link">GPT</a> or <a href="/home/gemini/generate" class="seo-inline-link">Gemini</a> channel.'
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
      question: 'How do I try Claude chat on FuseAITools?',
      answer:
        'Open the <strong>Claude</strong> page, pick a model, type a message, and send. Credits are deducted from your balance by actual token usage; the pricing page lists subscription discounts and credit top-ups.'
    }
  ],

  sections: [
    { type: 'intro' },
    { type: 'definition' },
    {
      type: 'prose',
      id: 'positioning-heading',
      title: '💬 Claude on FuseAITools',
      html: 'Claude on <a href="/" class="seo-inline-link">FuseAITools</a> is the specialist pick for <strong>writing quality and document analysis</strong>: draft and refine long-form text, review contracts or reports page by page, or hand over a chart and ask questions about it. Haiku-class models keep iteration cheap; fable-class models take the final pass when nuance matters. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Claude Chat Core Features',
      items: [
        { icon: '🗂️', title: '13 Online Models', description: 'Full Claude line-up in one workspace—switch speed/quality tiers per task.' },
        { icon: '📚', title: 'Long-Document Dialogue', description: 'Built for nuanced conversation over reports, contracts, and manuscripts.' },
        { icon: '👁️', title: 'Vision Input', description: 'Upload PDFs, charts, and diagrams—the model reads layout, not just text.' },
        { icon: '🧠', title: 'Deep Thinking', description: 'Optional reasoning tier for harder coding and analysis turns.' },
        { icon: '🌐', title: 'Multilingual', description: 'Strong cross-language writing, translation-aware editing, and analysis.' },
        { icon: '⚡', title: 'Token Billing', description: 'From <strong>21 credits</strong> per 1M prompt tokens on the fast tier.' }
      ]
    },
    { type: 'faq', id: 'faq-heading', title: '❓ FAQ (Claude Chat)' }
  ],

  tips: [
    {
      pricing: true,
      html: '💳 Chat is billed <strong>per 1M tokens</strong> on this channel (21 credits prompt → 6,174 credits completion across the 13 tiers). New users get <strong>10 free credits</strong> on sign-up. <a href="/pricing" class="seo-pricing-link">View pricing</a> for subscription discounts and credit top-ups.'
    },
    {
      pricing: false,
      html: '🤖 Comparing engines? The same workspace runs <a href="/home/gpt/generate" class="seo-inline-link">GPT</a>, <a href="/home/deepseek/generate" class="seo-inline-link">DeepSeek</a>, <a href="/home/gemini/generate" class="seo-inline-link">Gemini</a>, <a href="/home/grok-chat/generate" class="seo-inline-link">Grok Chat</a>, and <a href="/home/kimi/generate" class="seo-inline-link">Kimi</a>.'
    }
  ],

  watchPathIncludes: '/home/claude/generate'
}
