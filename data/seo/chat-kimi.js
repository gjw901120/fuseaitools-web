/**
 * Kimi chat 通道 SEO 内容数据
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：ChatKimiSeoContent.vue）
 * 事实源：pages/home/kimi/generate.vue、ChatInterface.vue CHAT_CHANNELS、docs/PRICING_MAPPING.md「### 26. Chat 通道」
 */
export default {
  component: 'ChatKimiSeoContent',
  rootId: 'chat-kimi-section',
  rootClass: 'chat-seo',
  meta: {
    name: 'Kimi chat on FuseAITools',
    category: 'ChatApplication',
    description:
      'Moonshot Kimi chat on FuseAITools—Kimi k3 for long-context document work: read whole manuals, codebases, and reports in one pass, with streamed thinking content so you can inspect the reasoning. Billed per 1M tokens (741 / 3,705 credits). 10 free credits on sign-up.'
  },
  badge: '💬 Kimi chat · Long context · Streamed thinking',

  introByPath: {
    '/home/kimi/generate': {
      title: '⭐ Kimi Chat',
      lead: 'Run <strong>Kimi k3</strong> from Moonshot AI—a long-context reasoning model built for <strong>document-heavy work</strong>: whole manuals, codebases, and reports read <strong>in one pass</strong>, answered with the source in mind, with <strong>streamed thinking content</strong> you can inspect. Billing is <strong>per 1M tokens</strong>: <strong>741 credits</strong> prompt / <strong>3,705 credits</strong> completion.'
    }
  },

  definitionByPath: {
    '/home/kimi/generate': {
      title: 'What is Kimi chat on FuseAITools?',
      body: '<strong>Kimi chat</strong> on FuseAITools is a token-billed conversation workspace for Moonshot AI long-context models. Kimi k3 reads entire documents and repositories in one pass, answers grounded in that source material, and streams its reasoning steps before the final reply—turning black-box answers into inspectable ones.'
    }
  },

  faqByPath: {
    '/home/kimi/generate': [
      {
        question: 'What is Kimi k3 best at?',
        answer:
          '<strong>Long-context, document-heavy reasoning</strong>—paste or attach whole manuals, codebases, and reports and Kimi k3 reads them in one pass, answering with the source in mind.'
      },
      {
        question: 'Does Kimi show its reasoning on FuseAITools?',
        answer:
          'Yes. The Kimi k3 channel <strong>streams thinking content</strong>, so you can watch how an answer was reached before (and while) the final reply is produced.'
      },
      {
        question: 'How is Kimi chat priced?',
        answer:
          'One online tier (Kimi k3) bills <strong>741 credits per 1M prompt tokens</strong> and <strong>3,705 credits per 1M completion tokens</strong>—long documents cost more to read in, which the prompt rate reflects.'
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
      question: 'How do I try Kimi chat on FuseAITools?',
      answer:
        'Open the <strong>Kimi</strong> page, attach a document or paste a codebase, ask your question, and send. Credits are deducted from your balance by actual token usage; the pricing page lists subscription discounts and credit top-ups.'
    }
  ],

  sections: [
    { type: 'intro' },
    { type: 'definition' },
    {
      type: 'prose',
      id: 'positioning-heading',
      title: '💬 Kimi on FuseAITools',
      html: 'Kimi on <a href="/" class="seo-inline-link">FuseAITools</a> is the reading machine of the chat line-up: hand it the 300-page spec, the unfamiliar repository, or the stack of reports and ask cross-document questions in one go—no chunking rituals required. Streamed thinking makes the reasoning auditable, which matters exactly when the source is large. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Kimi Chat Core Features',
      items: [
        { icon: '📚', title: 'Whole-Document Context', description: 'Manuals, codebases, and reports read <strong>in one pass</strong>.' },
        { icon: '🔍', title: 'Source-Grounded Answers', description: 'Replies stay anchored to the material you provided.' },
        { icon: '🧠', title: 'Streamed Thinking', description: 'Kimi k3 shows its reasoning steps as they happen—inspectable, not a black box.' },
        { icon: '📎', title: 'File Attachments', description: 'Upload documents as conversation context.' },
        { icon: '⚡', title: 'Token Billing', description: '<strong>741 / 3,705 credits per 1M tokens</strong> (prompt / completion).' }
      ]
    },
    { type: 'faq', id: 'faq-heading', title: '❓ FAQ (Kimi Chat)' }
  ],

  tips: [
    {
      pricing: true,
      html: '💳 Chat is billed <strong>per 1M tokens</strong> on this channel (741 credits prompt / 3,705 credits completion). New users get <strong>10 free credits</strong> on sign-up. <a href="/pricing" class="seo-pricing-link">View pricing</a> for subscription discounts and credit top-ups.'
    },
    {
      pricing: false,
      html: '🤖 Comparing long-context engines? <a href="/home/claude/generate" class="seo-inline-link">Claude</a> covers document-heavy analysis with 13 tiers; <a href="/home/deepseek/generate" class="seo-inline-link">DeepSeek</a> is the low-rate pick for code and math.'
    }
  ],

  watchPathIncludes: '/home/kimi/generate'
}
