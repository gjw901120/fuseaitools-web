/**
 * GPT chat 通道 SEO 内容数据
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：ChatGptSeoContent.vue）
 * 事实源：pages/home/gpt/generate.vue、ChatInterface.vue CHAT_CHANNELS、docs/PRICING_MAPPING.md「### 26. Chat 通道」
 */
export default {
  component: 'ChatGptSeoContent',
  rootId: 'chat-gpt-section',
  rootClass: 'chat-seo',
  meta: {
    name: 'GPT chat on FuseAITools',
    category: 'ChatApplication',
    description:
      'OpenAI GPT chat on FuseAITools—eight online models from gpt-6-luna to gpt-6-astra, per-message web search, switchable deep thinking, document and image attachments, token-based credit billing. 10 free credits on sign-up.'
  },
  badge: '💬 GPT chat · 8 online models · Web search · Deep thinking',

  introByPath: {
    '/home/gpt/generate': {
      title: '⭐ GPT (ChatGPT) Chat',
      lead: 'Chat with the OpenAI GPT series in one workspace—<strong>eight online models</strong> from the entry-rate <strong>gpt-6-luna</strong> to the flagship <strong>gpt-6-astra</strong>, with <strong>per-message web search</strong>, a <strong>deep thinking toggle</strong>, and document or image attachments. Billing is <strong>per 1M tokens</strong>: prompt rates start at <strong>9 credits</strong> and completion rates reach <strong>4,320 credits</strong>.'
    }
  },

  definitionByPath: {
    '/home/gpt/generate': {
      title: 'What is GPT chat on FuseAITools?',
      body: '<strong>GPT chat</strong> on FuseAITools is a streaming chat workspace for the OpenAI GPT model family. It combines code generation, creative writing, mathematical reasoning, and multi-turn problem solving in one interface, adds controls for web search, deep thinking, and file attachments, and deducts credits by the tokens a reply actually consumes instead of a flat per-run fee.'
    }
  },

  faqByPath: {
    '/home/gpt/generate': [
      {
        question: 'Which GPT models are available on FuseAITools?',
        answer:
          '<strong>Eight GPT models</strong> are online, spanning the gpt-6 family—from <strong>gpt-6-luna</strong> (prompt from <strong>9 credits per 1M tokens</strong>) to the flagship <strong>gpt-6-astra</strong> (completion up to <strong>4,320 credits per 1M tokens</strong>). Switch tiers in the model dropdown above the composer.'
      },
      {
        question: 'Can GPT search the web or use my files?',
        answer:
          'Yes on both. The <strong>web search</strong> toggle grounds a message in live results, and you can <strong>attach PDF, Word, spreadsheet, slide, or image files</strong> as context—the selected model reads them alongside your prompt.'
      },
      {
        question: 'Does deep thinking cost more on GPT chat?',
        answer:
          'It can. Turning on <strong>deep thinking</strong> makes the model stream extra reasoning before the final answer, and that output is billed by tokens. Leave it off for fast drafts; the channel default reasoning tier is medium.'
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
      question: 'How do I try GPT chat on FuseAITools?',
      answer:
        'Open the <strong>GPT</strong> page, pick a model, type a message, and send. Credits are deducted from your balance by actual token usage; the pricing page lists subscription discounts and credit top-ups.'
    }
  ],

  sections: [
    { type: 'intro' },
    { type: 'definition' },
    {
      type: 'prose',
      id: 'positioning-heading',
      title: '💬 GPT on FuseAITools',
      html: 'The GPT family on <a href="/" class="seo-inline-link">FuseAITools</a> covers the full chat spectrum: use <strong>gpt-6-luna</strong> for high-volume drafts at the lowest token rate, the mid tiers for balanced everyday work, and <strong>gpt-6-astra</strong> when an answer needs maximum reasoning. Every tier streams its replies, keeps reopenable conversation history, and bills <strong>per 1M tokens</strong> with credits. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ GPT Chat Core Features',
      items: [
        { icon: '🗂️', title: '8 Online Models', description: 'One workspace spanning the gpt-6 family—switch tiers per task and budget.' },
        { icon: '🔎', title: 'Web Search Toggle', description: 'Ground a single message in live web results when freshness matters.' },
        { icon: '🧠', title: 'Deep Thinking', description: 'Optional reasoning stream before the answer; channel default tier is medium.' },
        { icon: '📎', title: 'Files as Context', description: 'Attach PDFs, Word docs, spreadsheets, slides, or images alongside the prompt.' },
        { icon: '⚡', title: 'Token Billing', description: 'Credits follow real usage—from <strong>9 credits</strong> per 1M prompt tokens.' },
        { icon: '💬', title: 'Multi-turn History', description: 'Conversations persist and reopen from your records list.' }
      ]
    },
    { type: 'faq', id: 'faq-heading', title: '❓ FAQ (GPT Chat)' }
  ],

  tips: [
    {
      pricing: true,
      html: '💳 Chat is billed <strong>per 1M tokens</strong> on this channel (9 credits prompt → 4,320 credits completion across the eight tiers). New users get <strong>10 free credits</strong> on sign-up. <a href="/pricing" class="seo-pricing-link">View pricing</a> for subscription discounts and credit top-ups.'
    },
    {
      pricing: false,
      html: '🤖 Prefer another engine? The same chat workspace runs on <a href="/home/claude/generate" class="seo-inline-link">Claude</a>, <a href="/home/gemini/generate" class="seo-inline-link">Gemini</a>, <a href="/home/grok-chat/generate" class="seo-inline-link">Grok Chat</a>, and <a href="/home/kimi/generate" class="seo-inline-link">Kimi</a>.'
    }
  ],

  watchPathIncludes: '/home/gpt/generate'
}
