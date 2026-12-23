/**
 * 14 个工具二级路由的静态详情页配置：模型介绍 + 三级子功能与跳转链接
 * 用于 /home/{tool} 概览页，每个功能卡片链接到 /home/{tool}/{child}
 */
export const toolOverviews = {
  gpt: {
    title: 'GPT',
    category: 'Chat',
    showCategory: false,
    introFullWidth: true,
    intro: 'The OpenAI GPT series represents the most advanced conversational AI available today, combining code generation, creative writing, mathematical reasoning, and complex problem-solving in one platform. Newer models keep responses fast while using extended "thinking" for hard tasks, significantly reducing hallucinations and following instructions more reliably. Use the latest GPT on FuseAITools for dialogue, code generation, and analysis—all without switching tools.',
    features: [
      { name: 'Chat & Generate', path: '/home/gpt/generate', description: 'Multi-turn dialogue, content creation, code generation, and step-by-step reasoning—with optional extended thinking for complex tasks.' }
    ],
    sections: [
      {
        title: 'Core technical strengths',
        content: `Multimodal intelligence: Deep language understanding and generation with coherent, natural replies; code intelligence across 30+ languages with debugging, refactoring, and optimization; step-by-step math reasoning from basics to advanced; and structured breakdown of complex problems with clear solutions.

New architecture: A fast core for everyday use; extended thinking for deep reasoning on complex tasks; strong hallucination reduction for fewer factual errors; and accurate follow-through on multi-step instructions.`
      },
      {
        title: 'Core capabilities',
        content: `Smart dialogue and content: Multi-turn context (e.g. 128K tokens), personalized interaction, multilingual support (e.g. English and Chinese), and emotionally aware replies. Content creation covers creative writing (fiction, poetry, scripts, copy), professional documents (reports, proposals, technical docs), social content (posts, scripts), and translation and localization.

Code generation and dev support: 30+ languages (Python, JavaScript, Java, C++, Go, Rust, etc.), code generation from descriptions, review for bugs and security, refactoring and optimization, and debugging help. Use cases include API integration, algorithm implementation, test generation, and documentation from code.

Complex problem-solving: Step-by-step math and logic with multiple solution approaches and plain-language explanations; data analysis and insights, decision support, option comparison, and trend prediction.

Extended reasoning: Task decomposition and execution plans, multi-angle analysis, hypothesis testing, and long-document summarization and analysis.`
      },
      {
        title: 'Application scenarios',
        content: `Enterprise: Customer service and FAQ automation, content marketing and personalization, internal knowledge Q&A, and business intelligence reporting.

Education and research: Personalized tutoring and Q&A, literature review and thesis support, programming teaching with examples and error explanation, and academic writing structure and refinement.

Creative and content: Script and dialogue writing, game NPC and narrative design, ad copy and slogans, and editing and proofreading.

Technical development: Rapid prototyping and concept code, API and user documentation, code migration across languages or frameworks, and DevOps scripts and config generation.`
      },
      {
        title: 'Platform integration on FuseAITools',
        content: `Seamless access without complex API setup; cost-aware token usage; real-time performance and quality visibility; and enterprise-grade security and privacy.

Workflow: Batch handling of multiple requests, saved prompt templates, flexible model and parameter choice, and shared history and best practices for teams.`
      },
      {
        title: 'Technical specs',
        content: `Context: Standard 128K tokens with support for long documents. Response: Millisecond- to second-level latency with optional streaming. Accuracy: Leading factual accuracy. Multimodal: Image understanding when used with vision-capable models.

Models: GPT-5 series for general use; specialized variants for code, math, etc.; and support for custom or fine-tuned models in enterprise settings.`
      },
      {
        title: 'Reliability and safety',
        content: `Content filtering and safety mechanisms; fact-checking and reduced hallucinations; originality and copyright awareness; and encrypted, secure storage of conversation data.`
      },
      {
        title: 'Best practices',
        content: `Give clear, specific instructions and constraints; break complex tasks into steps; provide context and examples; and iterate on initial outputs. Advanced patterns: chain-of-thought prompting, few-shot examples, self-correction, and role or domain specification.`
      },
      {
        title: 'Try GPT on FuseAITools',
        content: `Use the latest GPT for chat, code, and analysis in one place. Whether you are a developer, creator, educator, or business user, the GPT series delivers a powerful, reliable assistant to boost productivity and creativity. Start a conversation and explore what’s possible.`
      }
    ]
  },
  deepseek: {
    title: 'DeepSeek',
    category: 'Chat',
    showCategory: false,
    introFullWidth: true,
    intro: 'DeepSeek delivers strong code intelligence and long-context reasoning: trained on massive code and text, it excels at multi-language programming (80+ languages), debugging, and mathematical reasoning. Open and commercially friendly, it rivals top closed-source models on coding benchmarks. Use DeepSeek on FuseAITools for development support, deep analysis, and creative writing with long-context applications.',
    features: [
      { name: 'Chat & Generate', path: '/home/deepseek/generate', description: 'Code generation, refactoring, debugging, explanation, and Q&A with 128K context and strong reasoning.' }
    ],
    sections: [
      {
        title: 'Technical architecture',
        content: `Multilingual code intelligence: 80+ languages (Python, JavaScript, Java, C++, Go, Rust, etc.); cross-language paradigms and best practices; style and project-convention adaptation; framework and library awareness.

Long-context reasoning: 128K-token context; complex multi-step problem decomposition; consistent technical context across long conversations; multi-file and multi-document analysis.`
      },
      {
        title: 'Core capabilities',
        content: `Code generation: Implement features from natural language; API calls, data models, interfaces; algorithms (multiple implementations and optimizations); tests and unit tests.

Optimization and refactor: Performance analysis and optimization; refactor steps and best practices; design patterns and implementation; review and improvement suggestions.

Debugging and problem-solving: Error analysis and fixes; logic bugs and fixes; performance diagnosis and optimization; cross-platform and version compatibility.

Explanation and teaching: Plain-language concept explanations; code walkthroughs; best practices; learning paths and skill-up suggestions.`
      },
      {
        title: 'Use cases',
        content: `Software development: Prototypes, enterprise apps, open-source work, tech-stack migration. Data science: Data cleaning, analysis, visualization; ML training, evaluation, deployment; distributed and big-data; scientific and numerical computing. Education: Course materials and examples, personalized learning and exercises, homework help, skill assessment. Support and maintenance: API and technical docs, troubleshooting, performance tuning, security audit.`
      },
      {
        title: 'Technical highlights',
        content: `Code understanding: Syntax and semantics, design intent, dependencies, business logic. Generation: Context-aware from history; best-practice adherence; error handling and edge cases; comments and docs. Reasoning: Problem decomposition, solution comparison, optimization (performance, readability, maintainability), risk assessment. Learning: Project style, domain adaptation, tech trends, personalized responses.`
      },
      {
        title: 'Professional workflow',
        content: `Development: Describe requirements; discuss architecture and tech choices; generate core code; tests and QA; performance tuning; docs; deployment scripts. Debugging: Describe issue; analyze environment and config; review code; design tests; propose solutions; suggest prevention. Learning: Assess skills and gaps; plan learning; recommend projects; track progress.`
      },
      {
        title: 'Advanced tips',
        content: `Prompt structure: [Problem] + [Constraints] + [Expected output] + [Context] + [Special requirements]. Code prompts: Specify language and version; framework and libs; performance goals; test framework and coverage. Long context: Provide multiple files; use full history; attach docs and specs; develop in steps. Quality: Ask for review and optimization; full test coverage; security check; performance baseline and optimization.`
      },
      {
        title: 'Quality assurance',
        content: `Auto: Correctness (syntax, logic); best-practice compliance; performance snapshot; common security checks. Human: Architecture, business logic, maintainability, extensibility.`
      },
      {
        title: 'Try DeepSeek on FuseAITools',
        content: `DeepSeek on FuseAITools brings pro-grade code intelligence to real-world development. Whether you’re a developer, team lead, educator, or hobbyist, DeepSeek delivers strong support in one place. Make development faster, smarter, and more enjoyable.`
      }
    ]
  },
  claude: {
    title: 'Claude',
    category: 'Chat',
    showCategory: false,
    introFullWidth: true,
    intro: 'Anthropic\'s Claude is built for nuanced conversation, long documents, and helpful, accurate outputs. Strong on coding, analysis, and multilingual dialogue, with vision to read PDFs, charts, and diagrams. Newer versions add extended thinking, tool use, and fewer unnecessary refusals. Use Claude on FuseAITools for in-depth discussion, document understanding, and creative or technical writing.',
    features: [
      { name: 'Chat & Generate', path: '/home/claude/generate', description: 'Nuanced dialogue, 200K context, document and image analysis, extended thinking, and tool use in one flow.' }
    ],
    sections: [
      {
        title: 'Design philosophy',
        content: `Responsible AI: Constitutional AI and safety-first design; transparent reasoning and explainable responses.

Human-centered: Natural, human-like conversation; empathy and context; assistive, not replacement; honest about what it knows and doesn’t.`
      },
      {
        title: 'Core capabilities',
        content: `Dialogue: 200K-token context; emotion-aware responses; cultural sensitivity; style adaptation (formal, casual, professional).

Document analysis: PDF, Word, Excel, PPT, images, web; structured extraction; cross-document linking; summaries and key points.

Vision: Charts, flowcharts, architecture diagrams; image description; document OCR; spatial and layout understanding.

Extended thinking: Layered analysis; multiple perspectives; hypothesis testing; systems-level reasoning.`
      },
      {
        title: 'Use cases',
        content: `Academic and research: Literature review, paper structure and polish, data analysis, peer-style critique. Enterprise: Contract analysis, report generation, meeting notes and action items, knowledge management. Content and media: Creative writing (fiction, scripts, poetry), technical docs (API, manuals), content strategy, editing and proofing. Education and consulting: Tutoring, case analysis, career advice, decision support.`
      },
      {
        title: 'Technical highlights',
        content: `Long documents: Up to 100MB, multiple formats; smart chunking and context; key-point extraction; document Q&A. Multi-document: Relevance, contradiction detection, trend across time, synthesis and reports. Vision: Chart data and insights, image description, layout and structure, text + image fusion. Tools: Calculator, code execution, web search, file create/edit/manage.`
      },
      {
        title: 'Professional workflow',
        content: `Research: Upload docs; define questions; skim and extract; deep read; synthesize; conclusions; report. Business analysis: Gather docs; current-state analysis; trends; opportunity and risk; recommendations; presentation. Creative: Ideate; gather references; co-create and iterate; edit; final review.`
      },
      {
        title: 'Advanced tips',
        content: `Prompt: [Context] + [Question] + [Expected output] + [Constraints] + [Special requirements]. Dialogue: Stepwise for complex questions; multi-angle questions; challenge assumptions; follow-up for depth. Documents: Preprocess guidance; highlight key sections; effective questions; ask for citations. Extended thinking: Systems view; long-term impact; stakeholder perspectives; ethics.`
      },
      {
        title: 'Quality assurance',
        content: `Auto: Relevance, factual check, completeness, safety. Human: Logic, accuracy, depth and insight, practicality.`
      },
      {
        title: 'Try Claude on FuseAITools',
        content: `Claude on FuseAITools delivers deep thinking and nuanced conversation—strong analysis with a human-centered experience. Whether you need research, document analysis, or an insightful dialogue partner, Claude is here in one place. Elevate your thinking and discussion.`
      }
    ]
  },
  gemini: {
    title: 'Gemini',
    category: 'Chat',
    showCategory: false,
    introFullWidth: true,
    intro: 'Google\'s Gemini brings native multimodal understanding and agentic capabilities: text, image, audio, and video in one architecture; tool use (Search, Maps, code execution); and multi-step reasoning under user oversight. Gemini 2.0 is tuned for the agentic era—context understanding, planning ahead, and supervised actions. Use Gemini on FuseAITools for chat, coding, research, and any task that benefits from grounding and tools.',
    features: [
      { name: 'Chat & Generate', path: '/home/gemini/generate', description: 'Multimodal chat, 128K context, tool use (Search, Maps, code), and agentic planning in one flow.' }
    ],
    sections: [
      {
        title: 'Platform architecture',
        content: `Native multimodal: Unified text, image, audio, video; simultaneous multi-input understanding; cross-modal generation (one input, many output types); spatial and temporal understanding for video and motion.

Agentic: Multi-step planning for complex tasks; seamless Google and third-party tool integration; learning and adaptation from interaction; safe, human-supervised operation.`
      },
      {
        title: 'Core capabilities',
        content: `Multimodal dialogue: Text, image, audio, video in one turn; 128K-token context; dynamic style and depth; emotion-aware responses.

Tool use: Search—real-time web, fact-check, multi-language. Maps—location, local business, traffic, routes, geo analysis. Code execution—multiple languages, data and viz, API calls, compute and simulation. Planning—task decomposition, step ordering, resource use, progress tracking.`
      },
      {
        title: 'Use cases',
        content: `Research and academic: Literature search, data analysis, experiment design, paper collaboration. Development: Project and architecture planning, multi-language code and debug, API integration, deploy and ops. Business and decision: Market and trend research, competitive analysis, business planning, data-driven decision support. Education: Adaptive learning, project guidance, knowledge exploration, skill assessment and planning.`
      },
      {
        title: 'Technical highlights',
        content: `Multimodal output: Text (reports, articles, code, dialogue); image (infographics, diagrams); audio (speech, music, SFX); code (runnable snippets). Smart adaptation: Format choice, quality tuning, style consistency, interactivity. Tools: Auto tool selection, parameter tuning, error handling, result integration. Ecosystem: Google (Search, Maps, Calendar, Drive), third-party APIs, vertical tools, custom tools. Agent: Goal understanding, executable plans, risk assessment, learning from outcomes.`
      },
      {
        title: 'Professional workflow',
        content: `Research: Define question; gather with search; analyze; form hypothesis; design experiment; run and analyze; write report. Development: Multimodal requirements; tech selection; prototype; implementation; test and deploy; feedback; iterate. Business: Identify problem; collect data; analyze; propose solution; predict effect; monitor; evaluate.`
      },
      {
        title: 'Advanced tips',
        content: `Prompt: [Task] + [Input type] + [Output requirement] + [Tool constraints] + [Quality]. Multimodal: Specify format and type; guide tool use; set quality bar; design interaction. Agent: Define autonomy and supervision; feedback to improve; build trust gradually. Tools: Combine tools; tune parameters; prevent errors; verify results.`
      },
      {
        title: 'Quality assurance',
        content: `Auto: Task completion; tool efficiency; multimodal quality; safety and compliance. Human: Planning quality; tool choice; execution and effect; risk.`
      },
      {
        title: 'Roadmap',
        content: `Smarter agents; deeper multimodal fusion; broader tool ecosystem; stronger personalization. Domain agents; team agents; workflow automation; real-time interaction. Enterprise, education, healthcare, and finance solutions.`
      },
      {
        title: 'Try Gemini on FuseAITools',
        content: `Gemini on FuseAITools brings the agentic era to your workflow—multimodal understanding and intelligent execution in one place. Whether you need research, multi-tool development, or an agent that plans and acts under your oversight, Gemini delivers. Raise your work and learning to a new level.`
      }
    ]
  },
  'grok-chat': {
    title: 'Grok Chat',
    category: 'Chat',
    showCategory: false,
    introFullWidth: true,
    intro: 'Grok is xAI\'s conversational model family, built around real-time context, direct answers, and strong science and coding reasoning. The Grok 4 series on FuseAITools runs on the OpenAI Responses protocol, takes documents and images as input, and lets you switch deep thinking on or off per message. Use Grok on FuseAITools for research-style Q&A, code review, and unfiltered brainstorming.',
    features: [
      { name: 'Chat & Generate', path: '/home/grok-chat/generate', description: 'Multi-turn dialogue with optional deep thinking (low to xhigh tiers on the server side) and file or image context in one flow.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Real-time conversation: Answers framed around current events, technical releases, and fast-moving topics, with a direct style that avoids hedging.

Reasoning and analysis: Step-by-step decomposition of science, math, and product questions; trade-off comparison; assumption checking.

Code work: Implementation from description, review for bugs and security, refactoring suggestions, and explanation of unfamiliar codebases.

Context input: Attach documents and images in the chat; text files are read into the prompt, images go in as multimodal blocks.`
      },
      {
        title: 'Model tiers on FuseAITools',
        content: `grok-4-5, grok-4-6, and grok-4-7 are all available under Model selection and share the same token pricing structure (249 credits per 1M input tokens, 741 per 1M output tokens).

Deep thinking is a per-message switch. Turning it off asks the channel for the light tier; turning it on requests the deep tier, at the cost of a slower first token.`
      },
      {
        title: 'Channel limits worth knowing',
        content: `No server-side web search: the Grok chat channel exposes only function-style tools, so there is no search toggle and search cost is never added to your bill.

No visible reasoning stream: this channel does not return thinking text to callers, so the Reasoning panel stays empty even with deep thinking enabled—the model still reasons, you just do not see the trace.

Thinking tiers are low / medium / high / xhigh; anything outside that list is rejected by the server before the call is billed.`
      },
      {
        title: 'Use cases',
        content: `Research and explainer work: dig into a technical topic, compare options, and get the assumptions spelled out.

Development: prototype code, review a diff, debug an error message, migrate between frameworks.

Writing and editing: drafts with a blunt editorial voice, structure critique, headline and copy variants.

Learning: worked solutions with intermediate steps, concept summaries, quiz-style recall.`
      },
      {
        title: 'Best practices',
        content: `State the constraint set early (language, version, performance target, style) so the first answer is already close.

Turn deep thinking on only for the messages that need it—everyday lookups are faster on the light tier.

Attach the source document instead of paraphrasing it; the channel reads files into context directly.

Ask for the reasoning chain in prose when you need to audit an answer, since the thinking stream is not returned.`
      },
      {
        title: 'Try Grok Chat on FuseAITools',
        content: `Grok Chat on FuseAITools brings xAI's direct, real-time conversational style into the same credits account as your image, audio, and video tools. Start a conversation, switch deep thinking on for the hard questions, and keep the whole thread in one history.`
      }
    ]
  },
  kimi: {
    title: 'Kimi',
    category: 'Chat',
    showCategory: false,
    introFullWidth: true,
    intro: 'Kimi is Moonshot AI\'s long-context reasoning model, built for reading entire documents, codebases, and reports in one pass and answering with the source in mind. Kimi k3 on FuseAITools streams its thinking content, so you can open the Reasoning panel and see how an answer was reached. Use Kimi on FuseAITools for document-heavy research, long-code comprehension, and multi-step analysis.',
    features: [
      { name: 'Chat & Generate', path: '/home/kimi/generate', description: 'Long-context Q&A with visible streaming reasoning, file and image attachments, and a per-message deep thinking switch.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Long-context reading: hold whole manuals, contracts, and multi-file codebases in one conversation and answer questions that span them.

Visible reasoning: the thinking stream is returned as a separate channel from the answer, so the model's decomposition stays inspectable without polluting the reply.

Document and image input: attach files in the chat; text documents are read into context, images go in as multimodal blocks.

Structured output: summaries, extraction tables, comparison matrices, and citation-style pointers back into the supplied material.`
      },
      {
        title: 'Model and pricing',
        content: `kimi-k3 is the single model on this channel, billed per token at 741 credits per 1M input tokens and 3705 per 1M output tokens.

Deep thinking is a per-message switch: off asks for the light tier, on asks for the deep tier. Output tokens are the expensive side of the bill, so long reasoning runs cost materially more than short answers.`
      },
      {
        title: 'Channel limits worth knowing',
        content: `No web search: the vendor documents this series as not supporting search tools, so there is no search toggle and the field is not sent at all.

Thinking tiers are low / medium / high; a tier outside that list is rejected by the server before any billing happens.

Reasoning text is displayed but never merged into the answer, and it is not replayed as assistant output in later turns.`
      },
      {
        title: 'Use cases',
        content: `Document work: contract and policy review, technical documentation Q&A, literature triage, report summarization.

Codebase comprehension: read several files at once, explain an unfamiliar module, trace a bug across call sites.

Research: compare claims across sources, build an evidence table, surface contradictions.

Teaching: worked solutions with the reasoning shown, step-by-step concept explanations, exercise generation.`
      },
      {
        title: 'Best practices',
        content: `Attach the real document rather than a summary of it—the long context is the point of this channel.

Ask a scoped question per turn; broad "tell me everything" prompts burn output credits on structure you did not need.

Open the Reasoning panel when you need to audit an answer, and close it when you only want the result.

Turn deep thinking on for multi-hop questions and leave it off for lookups inside the supplied material.`
      },
      {
        title: 'Try Kimi on FuseAITools',
        content: `Kimi on FuseAITools puts long-context reading and inspectable reasoning behind the same credits account as the rest of the toolbox. Upload the document, ask the question, and watch the reasoning arrive alongside the answer.`
      }
    ]
  },
  'gpt-image': {
    title: 'GPT Image',
    category: 'Image',
    showCategory: false,
    introFullWidth: true,
    intro: 'GPT Image is OpenAI\'s image generation and editing model family. It supports classic 1.5 and v2 workflows plus the new 2.5 Flare / Sunburst generations and edits, with strong instruction following, text rendering, style consistency, 13 aspect ratios, 1K/2K/4K resolution tiers, and 1K background control.',
    features: [
      { name: 'Text to Image', path: '/home/gpt-image/text-to-image', description: 'Classic GPT Image 1.5 text-to-image generation with prompt-driven creation and quality controls.' },
      { name: 'Image to Image', path: '/home/gpt-image/image-to-image', description: 'Classic GPT Image 1.5 image editing with reference images and prompt-based transformations.' },
      { name: 'v2 Text to Image', path: '/home/gpt-image/v2-text-to-image', description: 'Generate with model gpt-image-2-text-to-image, supporting up to 20000 prompt characters plus aspect ratio and 1K/2K/4K resolution settings.' },
      { name: 'v2 Image to Image', path: '/home/gpt-image/v2-image-to-image', description: 'Edit with model gpt-image-2-image-to-image using reference image + prompt, with v2 aspect ratio and resolution options.' },
      { name: '2.5 Flare Text to Image', path: '/home/gpt-image/v2-5-flare-text-to-image', description: 'Model gpt-image-2-5-flare-text-to-image: required prompt up to 20000 characters, 13 aspect ratios, required 1K/2K/4K resolution (billing tier), optional background at 1K.' },
      { name: '2.5 Flare Image to Image', path: '/home/gpt-image/v2-5-flare-image-to-image', description: 'Model gpt-image-2-5-flare-image-to-image: prompt up to 20000 characters plus up to 16 optional reference URLs, with 13 ratios, resolution billing and 1K background control.' },
      { name: '2.5 Sunburst Text to Image', path: '/home/gpt-image/v2-5-sunburst-text-to-image', description: 'Model gpt-image-2-5-sunburst-text-to-image: bright, detail-dense generation from a required prompt, 13 aspect ratios and 1K/2K/4K resolution tiers.' },
      { name: '2.5 Sunburst Image to Image', path: '/home/gpt-image/v2-5-sunburst-image-to-image', description: 'Model gpt-image-2-5-sunburst-image-to-image: restyle or composite up to 16 optional references under the same ratio, resolution and background rules.' }
    ],
    sections: [
      {
        title: 'GPT Image 2.5 Flare & Sunburst Workflows',
        content: `2.5 Flare Text to Image (gpt-image-2-5-flare-text-to-image): prompt is required and capped at 20000 characters; aspectRatio accepts auto, 1:1, 3:2, 2:3, 4:3, 3:4, 16:9, 9:16, 21:9, 27:16, 16:27, 9:8, 8:9 (default auto); resolution is required and is the billing dimension (1K / 2K / 4K); background is optional (transparent / opaque / auto) and only supported at 1K.

2.5 Flare Image to Image (gpt-image-2-5-flare-image-to-image): same prompt, ratio and resolution rules, plus inputUrls—an optional list of up to 16 reference image URLs for editing and multi-reference composition.

2.5 Sunburst Text to Image (gpt-image-2-5-sunburst-text-to-image): the Sunburst variant of the 2.5 family with the identical parameter surface—required prompt ≤20000 characters, 13 aspect ratios, required 1K/2K/4K resolution, 1K-only background.

2.5 Sunburst Image to Image (gpt-image-2-5-sunburst-image-to-image): required prompt plus up to 16 optional reference URLs, billed by the selected resolution tier.

Constraint note: the extreme ratios 27:16, 16:27, 9:8, 8:9 and the background parameter are only valid at 1K, so the form disables them and clears any selection when you switch to 2K or 4K.`
      },
      {
        title: 'Platform Strengths & Technical Highlights',
        content: `Deep Understanding & Precise Control

Unified Multimodal Architecture: Deeply aligns vision and language to parse vague intent and translate abstract concepts (e.g., "the loneliness of cyberpunk") into precise visual output.

Professional-Grade Visual Control: Enables fine adjustments to composition (viewpoint, focal length), color (saturation, temperature), lighting (direction, intensity), and style (brushstroke, texture).

Real-Time Feedback Optimization: Iteratively refines through dialogue, with built-in aesthetic evaluation and conflict detection to ensure every modification meets user expectations.

Seamless Workflow

Zero-Switch Experience: Generate, edit, and optimize within a unified conversation interface, eliminating the need to switch between multiple traditional software windows.

In-Context Memory: Maintains style and context consistency throughout the chat history, supporting version rollback and the combinatorial optimization of key elements.`
      },
      {
        title: 'Typical Use Cases',
        content: `Concept Development: Concept art for games/film, storyboards, mood boards, brand exploration, product design.

Commercial Creation: Social media content, advertising concepts, product-in-scene composites, presentation visuals.

Design & Prototyping: High-fidelity UI/UX mockups, packaging design, interior/exterior spatial visualization.

Education & Communication: Scientific visualizations, instructional diagrams, infographics for complex reports.`
      },
      {
        title: 'Advanced Tips',
        content: `Effective Prompt Structure: [Subject] + [Setting] + [Mood] + [Technical Parameters] + [Style Reference]

Precise Instructions: Use quantifiable descriptions (e.g., "increase saturation by 30%," "warmer tones," "follow the rule of thirds") for accurate results.

Style Fusion: Blend different artistic genres, fuse traditional and digital elements, and explore cross-cultural visual evolution.

Iteration Strategy: Follow an optimization path from global to local: finalize the composition first, then refine details, and finally combine key elements.`
      },
      {
        title: 'Quality Standards & Roadmap',
        content: `Quality Assurance: Features built-in automated aesthetic evaluation, technical artifact detection (noise, artifacts), and analysis of creative and commercial fit.

Content Safety: Strictly adheres to brand alignment guidelines and cultural sensitivity principles.

Future Roadmap: Will support more detailed dynamic image generation, 2D-to-3D capabilities, and real-time collaboration features, with specialized editions planned for enterprises, educational institutions, and professional creators.`
      }
    ]
  },
  ideogram: {
    title: 'Ideogram',
    category: 'Image',
    showCategory: false,
    introFullWidth: true,
    intro: 'Ideogram  is  image generation model, offering text-to-image, image editing, reframing, and remixing with improved consistency and creative control.',
    features: [
      { name: 'v3-text-to-image', path: '/home/ideogram/v3-text-to-image', description: 'Generate images from rich natural language prompts, with optional rendering speed, style, prompt expansion, image size, seed, and negative prompt controls.' },
      { name: 'v3-edit', path: '/home/ideogram/v3-edit', description: 'Mask-based image editing: upload an image and mask, then fill or modify the masked region with a new prompt.' },
      { name: 'v3-remix', path: '/home/ideogram/v3-remix', description: 'Remix an existing image with a new prompt, controlling strength, style, size, speed, seed, and negative prompt.' },
      { name: 'v3-reframe', path: '/home/ideogram/v3-reframe', description: 'Reframe an image into new aspect ratios and resolutions (square, portrait, landscape), with optional style, speed, and multi-image outputs.' },
      { name: 'character', path: '/home/ideogram/character', description: 'Generate character-centric scenes from reference images, preserving identity while changing setting, pose, or style.' },
      { name: 'character-edit', path: '/home/ideogram/character-edit', description: 'Edit part of a character image using masks and reference images to adjust looks, clothing, or pose while keeping identity.' },
      { name: 'character-remix', path: '/home/ideogram/character-remix', description: 'Remix character images with new prompts and style references, controlling strength, size, and negative prompts for nuanced variations.' }
    ],
    sections: [
      {
        title: 'Core Features',
        content: `Text to Image (v3-text-to-image): Generate images from detailed text prompts, with options for TURBO/BALANCED/QUALITY rendering speed, style presets (AUTO, GENERAL, REALISTIC, DESIGN), MagicPrompt expansion, multiple aspect ratios (square, portrait, landscape), and seed/negative prompt control up to 5000 characters.

Image Editing (v3-edit): Upload an image and a mask of the same size, then use a prompt to inpaint or modify only the masked region; supports rendering speed, MagicPrompt, and seed for reproducibility.

Image Remixing (v3-remix): Provide an input image and a remix prompt, optionally setting style, size, speed, expand_prompt, number of images, strength, seed, and negative prompt to explore new variations on the same base.

Reframing (v3-reframe): Reframe existing images into different target aspect ratios and resolutions (square, square_hd, portrait_4_3, portrait_16_9, landscape_4_3, landscape_16_9), with optional style, speed, num_images, and seed.`
      },
      {
        title: 'Character Tools',
        content: `Character (character): Use one or more reference images as character anchors, then place them into new scenes described by a prompt. Control rendering speed (TURBO, BALANCED, QUALITY), style (AUTO, REALISTIC, FICTION), MagicPrompt, num_images, image_size, seed, and negative_prompt for fine control.

Character Edit (character-edit): Upload an image, a matching mask, and character reference images to selectively edit parts of a character while preserving identity. Supports the same rendering_speed, style, expand_prompt, num_images, and seed controls for guided edits.

Character Remix (character-remix): Remix character images with new prompts and reference images, adjusting strength of the original, style, image_size, num_images, seed, and negative_prompt, plus optional style reference images and masks for even more precise control.`
      },
      {
        title: 'Typical Use Cases',
        content: `Brand and Product Visuals: Consistent product shots, lifestyle scenes, and campaign images; iterative refinement across formats (1:1, 4:3, 16:9).

Character-Driven Content: Game and animation characters, mascots, and influencers; consistent identity across multiple scenes, poses, and outfits.

Marketing and Social: Ad creatives, social posts, and story formats in portrait and landscape; fast remixing and reframing for each platform size.

Design and Illustration: Concept art, storyboards, editorial illustration, and mood pieces that need controlled style, composition, and character continuity.`
      },
      {
        title: 'Advanced Control & Workflow Tips',
        content: `Prompt Craft: Combine subject, setting, mood, camera, and style; use negative prompts for unwanted artifacts (e.g., "no text," "avoid blur," "no extra limbs").

Parameter Strategy: Start with BALANCED rendering speed; move to TURBO for quick ideation and QUALITY for final images. Use seeds to reproduce or iteratively refine good results.

Aspect Ratio & Size: Choose square or square_hd for avatars and thumbnails; portrait_16_9 or portrait_4_3 for social stories; landscape_16_9 or landscape_4_3 for web, slides, and video frames.

Character Consistency: For character modes, keep reference images clear and consistent; reuse reference_image_urls and seeds to maintain identity across scenes; use strength controls to balance between base image and new creative direction.`
      }
    ]
  },
  'gpt-4o-image': {
    title: 'GPT 4o Image',
    category: 'Image',
    showCategory: false,
    introFullWidth: true,
    intro: 'ChatGPT 4o Image, is OpenAI\'s latest AI image generation model. It understands both text and visual context, allowing developers to create and edit images with remarkable accuracy. Unlike traditional diffusion models, ChatGPT 4o Image follows instructions precisely, supports consistent styles, and renders legible text — making it ideal for applications in design, marketing, and creative automation.',
    features: [
      { name: 'Generate', path: '/home/gpt-4o-image/generate', description: 'Generate new images from text or references; edit, refine, and iterate with natural language in one flow.' }
    ],
    sections: [
      {
        title: 'Platform strengths',
        content: `Unified multimodal: Vision–language alignment for deep text–image understanding; intent parsing from vague description to precise visuals; real-time refinement from feedback.

Workflow: Zero-switch—generate, edit, and optimize in one conversation; natural-language control for pro-level edits; iterative, dialogue-based refinement; strong reference understanding for style and content.`
      },
      {
        title: 'Core capabilities',
        content: `Generation: Turn abstract ideas into concrete visuals; control style, technique, and mood; smart composition and hierarchy; rich detail from concept to micro-level.

Editing: Natural-language edits (add, remove, replace, adjust); style transfer from references; parametric tweaks (color, brightness, contrast, sharpness).

Unified: Context and style consistency across the chat; full history and rollback; text + image references; step-by-step improvement from feedback.`
      },
      {
        title: 'Use cases',
        content: `Concept: Concept art (games, film, product), mood boards, storyboards, brand exploration. Commercial: Social content, ad concepts, product-in-scene, presentation visuals. Design and prototyping: UI/UX and product mockups, packaging, spatial visualization. Education and communication: Teaching visuals, science visualization, report graphics, communication aids.`
      },
      {
        title: 'Technical highlights',
        content: `Understanding: Scene and style parsing, emotion-to-visual mapping, cultural nuance. Control: Composition (viewpoint, focal length, depth, perspective); color (hue, saturation, value, balance); lighting (direction, intensity, temperature, shadows); style (brush, texture, abstraction). Smart optimization: Auto composition and color; conflict detection; quality assessment; multiple variants per concept.`
      },
      {
        title: 'Professional workflow',
        content: `Conversation flow: Describe intent; generate first draft; give feedback in chat; iterate; refine details; confirm final; export resolution and format. Reference-driven: Upload references for style; describe changes; generate style-consistent work; extend creatively while keeping the look.`
      },
      {
        title: 'Advanced tips',
        content: `Prompt structure: [Subject] + [Setting] + [Mood] + [Tech] + [Style reference]. Be precise: “increase saturation by 30%”, “slightly warmer”, “rule of thirds”, “golden hour”; use “no text”, “avoid oversaturated”. Iterate: Optimize from overall to local; adjust from previous result; save and compare versions; refine key elements then combine. Style fusion: Mix genres, blend traditional and digital, cross-cultural elements, temporal style evolution.`
      },
      {
        title: 'Quality assurance',
        content: `Auto: Aesthetic (composition, color); intent consistency; technical (resolution, noise, artifacts); creativity. Human: Creative fulfillment, commercial fit, brand alignment, cultural sensitivity.`
      },
      {
        title: 'Roadmap',
        content: `Finer detail and control; simple motion and dynamic images; 2D-to-3D; real-time collaboration. Education, enterprise, agency, and freelancer editions.`
      },
      {
        title: 'Try GPT-4o Image on FuseAITools',
        content: `GPT-4o Image on FuseAITools redefines visual creation—complex generation and editing become a natural conversation. Whether you’re a designer, marketer, educator, or enthusiast, you get an efficient, intuitive visual workflow in one place. Turn ideas into polished visuals.`
      }
    ]
  },
  'flux-kontext': {
    title: 'Flux Kontext',
    category: 'Image',
    showCategory: false,
    introFullWidth: true,
    intro: 'Flux is Black Forest Labs\' advanced image generation model that delivers photoreal detail, strong multi-reference consistency, and accurate text rendering with flexible control.',
    features: [
      { name: 'Generate', path: '/home/flux-kontext/generate', description: 'Current Flux Kontext generate/edit workflow with Pro/Max model controls.' },
      { name: 'Flux 2 Text to Image', path: '/home/flux-kontext/flux-2-text-to-image', description: 'Prompt-based image generation with aspect ratio and 1K/2K resolution.' },
      { name: 'Flux 2 Image to Image', path: '/home/flux-kontext/flux-2-image-to-image', description: 'Reference-based image editing with 1-8 input images, prompt, aspect ratio, and resolution.' },
      { name: 'Flux 2 Pro Text to Image', path: '/home/flux-kontext/flux-2-pro-text-to-image', description: 'Higher-fidelity text-to-image generation with Flux 2 Pro settings.' },
      { name: 'Flux 2 Pro Image to Image', path: '/home/flux-kontext/flux-2-pro-image-to-image', description: 'Higher-fidelity image-to-image generation with 1-8 input images and prompt control.' },
      { name: 'Flux 3 Klein Text to Image', path: '/home/flux-kontext/flux-3-klein-text-to-image', description: 'Prompt-only generation up to 4K—nine aspect ratios, 1-4 images per run, PNG/JPEG/WebP output. Credits scale by resolution and image count.' },
      { name: 'Flux 3 Klein Edit Image', path: '/home/flux-kontext/flux-3-klein-edit-image', description: 'Edit from 1-10 reference images plus prompt—1K/2K/4K, nine ratios with auto, 1-4 outputs.' }
    ],
    sections: [
      {
        title: 'Platform architecture',
        content: `Tiered quality: Pro—balanced quality and speed for professional use; Max—flagship fidelity and detail; adaptive optimization by task; progressive rendering from overview to detail.

Fine control: Precise style and composition parameters; consistent style across batches; control from macro concept to micro detail; content-aware optimization.`
      },
      {
        title: 'Core capabilities',
        content: `Generate: Single-prompt high-fidelity images with full control.

Pro tier: ~15–30s per image; professional quality and detail; cost-efficient; efficient batch (10+ images). Max tier: Leading fidelity; ultra-fine texture and detail; strong artistic expression; print-ready output.

Control: Style—movements (Renaissance, Baroque, Impressionist, Modern), techniques (oil, watercolor, sketch, digital), era (classical, retro, modern, futurist), culture. Composition—viewpoint (macro to micro), foreground/mid/background, selective focus and depth; visual balance and rhythm. Lighting and color—natural, studio, dramatic, cinematic; color theory; mood and time of day.`
      },
      {
        title: 'Industry applications',
        content: `Concept: Film and TV concept art, game art (characters, environments, props), product and brand exploration. Content: Social (Instagram, TikTok), blog imagery, marketing assets, presentation visuals. Design: UI/UX and packaging mockups, spatial and fashion concept visuals. Education and publishing: Textbook and science visuals, book and magazine art, training materials.`
      },
      {
        title: 'Technical specs',
        content: `Pro: 2048×2048, 24-bit, PNG/JPG/WEBP, smart compression. Max: Up to 4096×4096, Adobe RGB/ProPhoto RGB, TIFF/PSD, CMYK for print. Speed: Pro ~15–30s, Max ~45–90s per image; batch 10+; queue and priority.`
      },
      {
        title: 'Professional workflow',
        content: `Single-prompt: Define goal and tier (Pro/Max); craft prompt; set style, composition, color; preview; final generate; light post. Batch: Define scope; design template prompts; batch generate; quality check; standardize post; deliver to spec.`
      },
      {
        title: 'Advanced tips',
        content: `Prompt structure: [Subject] + [Atmosphere] + [Composition] + [Lighting] + [Style] + [Tech]. Tier strategy: Pro for speed and exploration; Max for final, detail-heavy work; mix—explore with Pro, refine chosen direction with Max. Micro control: Brush (direction, wash, line weight), materials (metal, fabric, glass), light (highlight, shadow, reflection), space (perspective, depth, atmosphere). Composition: Line and color for gaze; emotion and culture; functional layout.`
      },
      {
        title: 'Quality control',
        content: `Pro: Clarity, color, composition; style vs. prompt; resolution/format/size; intent. Max: Micro detail; artistic quality; industry standards; commercial fit. Human: Pro—commercial fit and cost; Max—artistic and professional depth; style accuracy; novelty.`
      },
      {
        title: 'Roadmap',
        content: `Near real-time generation; 2D-to-3D; subtle motion and interactive content; user-style training. In-image editing, style fusion, enterprise batch, API ecosystem. Film, game, design-agency, and enterprise-marketing editions.`
      },
      {
        title: 'Try Flux Kontext on FuseAITools',
        content: `Flux Kontext on FuseAITools gives you pro-grade image generation with the right balance of speed and quality. Whether you need fast concept exploration or max-fidelity final assets, you get the right tier and control in one place. Turn ideas into precise, high-quality visuals.`
      }
    ]
  },
  'nano-banana': {
    title: 'Nano Banana',
    category: 'Image',
    showCategory: false,
    introFullWidth: true,
    intro: 'Nano Banana on FuseAITools is Google\'s Gemini Flash Image suite across three generations: v1 (Text to Image, Image to Image, Pro Generate), the v2 family (Nano Banana 2, 2 Lite, and 2.1) with 20k prompts and optional reference images, and the v3 family—unified generation up to 8K with reference video and mask editing, plus layer decomposition, object segmentation, and upscale. Nano Banana 2 Lite unifies text-to-image and image-to-image at a single flat price; 2.1 adds 1K/2K/4K resolution billing; every v3 model bills a flat per-job price by resolution. Credits shown before each run. Pair with Seedream for ByteDance image workflows. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'Nano Banana v1 · Text to Image', path: '/home/nano-banana/generate', description: 'Generate from text—prompt up to 5000 chars, eleven aspect ratios including auto, PNG or JPEG output.' },
      { name: 'Nano Banana v1 · Image to Image', path: '/home/nano-banana/edit', description: 'Edit 1–10 images with natural-language prompts—style transfer, detail polish, or batch look unification.' },
      { name: 'Nano Banana v1 · Pro Generate', path: '/home/nano-banana/pro-generate', description: '1–10 reference images plus prompt—1K, 2K, or 4K resolution for production-ready assets.' },
      { name: 'Nano Banana 2 (v2)', path: '/home/nano-banana/nano-banana-2', description: 'Prompts up to 20,000 chars, optional 0–14 image inputs, fifteen aspect ratios, 1K/2K/4K, JPG or PNG output.' },
      { name: 'Nano Banana 2 Lite', path: '/home/nano-banana/nano-banana-2-lite', description: 'Unified text-to-image and image-to-image in one mode—20,000-char prompts, optional 0–10 references, fifteen aspect ratios, single flat credit price (no resolution tier).' },
      { name: 'Nano Banana 2.1', path: '/home/nano-banana/nano-banana-2-1', description: 'High-resolution v2 tier—20,000-char prompts, optional 0–10 references, fifteen aspect ratios, 1K/2K/4K output billed by resolution, JPG or PNG.' },
      { name: 'Nano Banana 3', path: '/home/nano-banana/nano-banana-3', description: 'Unified v3 entry—20,000-char prompts, optional 0–14 images, reference video, mask editing, background control, 1K/2K/4K/8K billed per job.' },
      { name: 'Nano Banana 3 Layer Decomposition', path: '/home/nano-banana/nano-banana-3-layer-decomposition', description: 'Split one image into a base plus 3–6 reusable PNG element layers—numLayers and per-layer prompts optional; flat price by resolution, not per layer.' },
      { name: 'Nano Banana 3 Segment', path: '/home/nano-banana/nano-banana-3-segment', description: 'Cut 1–6 objects out of one image as transparent PNGs by text descriptions or a red-marked annotation; placement original or centered.' },
      { name: 'Nano Banana 3 Upscale', path: '/home/nano-banana/nano-banana-3-upscale', description: 'Enlarge one image to 2K, 4K, or 8K with auto/JPEG/PNG/WebP output—flat credit price by target resolution.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `v1 — Text to Image (nano-banana): Required prompt (max 5000 chars). Image size 1:1, 9:16, 16:9, 3:4, 4:3, 3:2, 2:3, 5:4, 4:5, 21:9, auto. Output PNG or JPEG.

v1 — Image to Image (nano-banana-edit): Required 1–10 image URLs (JPEG/PNG/WebP, max 10MB each) + prompt (max 5000 chars). Same aspect ratios and output formats as text-to-image.

v1 — Pro Generate (nano-banana-pro): Required 1–10 image URLs + prompt (max 5000 chars). Resolution 1K, 2K, or 4K; eleven aspect ratios. Credit cost follows resolution tier.

v2 — Nano Banana 2 (nano-banana-2): Required prompt (max 20,000 chars); optional 0–14 image inputs. Resolution 1K/2K/4K; fifteen aspect ratios; JPG or PNG output.

v2 — Nano Banana 2 Lite (nano-banana-2-lite): Unified text-to-image and image-to-image in a single mode. Required prompt (max 20,000 chars) and aspectRatio (fifteen options including auto); optional 0–10 reference images. Single flat credit price with no resolution tier.

v2 — Nano Banana 2.1 (nano-banana-2-1): Required prompt (max 20,000 chars) and resolution (1K/2K/4K, the billing dimension); optional 0–10 image inputs, fifteen aspect ratios including auto, JPG or PNG output.

v3 — Nano Banana 3 (nano-banana-3): One unified entry for generation and editing—required prompt (max 20,000 chars), optional 0–14 images, an optional reference video, and an optional mask image (mask requires images, forces aspect ratio and background to auto, and excludes the video). Resolution 1K/2K/4K/8K is the flat per-job billing dimension; fifteen aspect ratios; background auto/transparent/opaque; PNG, JPEG, JPG, or WebP output.

v3 — Layer Decomposition (nano-banana-3-layer-decomposition): Exactly one source image; optional separation hint (max 2,000 chars), numLayers auto or 3–6, and 3–6 per-layer prompts (first = base image). Every layer exports as PNG; billed flat by per-layer resolution regardless of layer count.

v3 — Segment (nano-banana-3-segment): One source image plus at least one of—1–6 object descriptions (each ≤200 chars) or a red-marked annotation image. Placement original or centered; optional 500-char instruction; outputs are transparent PNGs at a flat per-job price by resolution.

v3 — Upscale (nano-banana-3-upscale): One image to a target of 2K, 4K, or 8K (no 1K); auto/JPEG/PNG/WebP output; flat price by target resolution.`
      },
      {
        title: 'Workflow',
        content: `v1 text to image: write a prompt → pick aspect ratio and output format → generate → download from history.

v1 image to image: upload 1–10 images → describe the edit → set ratio and format → generate.

v1 Pro: upload 1–10 reference images → write prompt → choose 1K/2K/4K and aspect ratio → generate.

v2 Nano Banana 2: write a long prompt (up to 20k chars) → optionally add 0–14 images → set resolution, ratio, and format → generate.

When to pick v1 vs v2: use v1 for fast prompt-only drafts, dedicated I2I edits, or mandatory-reference Pro 4K; use v2 for 20k-character briefs or optional multi-reference in one workflow.

v3 production pipeline: generate or edit in Nano Banana 3 (up to 8K) → decompose the winning artwork into PNG layers for design tools → segment the objects you need as transparent cut-outs → upscale finals to 8K. Each step is one flat per-job credit price keyed to resolution.

ByteDance creative pipeline: create or refine stills in Seedream, then animate in Seedance (v1 Lite I2V, 1.5 Pro, or Seedance 2).

All workflows run in the browser—no local GPU required.`
      },
      {
        title: 'Try Nano Banana on FuseAITools',
        content: `Nano Banana on FuseAITools delivers fast Gemini Flash Image generation and editing—whether you need social covers, style transfers, 4K or 8K production assets, editable layer decomposition, transparent cut-outs, or upscales. Open any workflow above and start creating. New users receive 10 free credits on sign-up.`
      }
    ]
  },
  midjourney: {
    title: 'Midjourney',
    category: 'Image',
    showCategory: false,
    introFullWidth: true,
    intro: 'Midjourney is a leading AI image tool for art and photorealistic imagery. Describe your idea in natural language, then use Upscale for higher resolution and Vary to explore alternatives. Used by artists, designers, and marketers for concept art, mood boards, and striking visuals. Use Midjourney on FuseAITools for a single, streamlined creative workflow.',
    features: [
      { name: 'Imagine', path: '/home/midjourney/imagine', description: 'Text-to-image with 200+ styles, composition, lighting, aspect ratio, and style strength.' },
      { name: 'Upscale', path: '/home/midjourney/upscale', description: '2×, 4×, 8× upscale with detail reconstruction, edge and texture preservation, batch support.' },
      { name: 'Vary', path: '/home/midjourney/vary', description: 'Subtle to strong variations, style transfer, composition changes; multi-variant exploration.' }
    ],
    sections: [
      {
        title: 'Platform philosophy',
        content: `Creative freedom and control: Language as brush—natural language as the primary medium; art diversity from classical to futurist; iterative refinement and exploration; community-driven inspiration.

Tech and art: Deep style and technique understanding; aesthetic intelligence (composition, color); rich detail at every scale; creative combinations beyond expectation.`
      },
      {
        title: 'Core features',
        content: `Imagine: Text to visual art. Specify 200+ styles (impressionist, surreal, cyberpunk, ink wash); mood and atmosphere; composition (close-up, panorama, aerial, low angle); lighting (natural, dramatic, cinematic, stage). Controls: aspect ratio (1:1, 4:3, 16:9, 9:16, custom); style strength; seed; negative prompts. Art-level: brushwork (oil, watercolor, sketch), materials (metal, fabric, glass), light and shadow, perspective and depth.

Upscale: Detail reconstruction, sharp edges, preserved texture, denoising. Modes: 2×, 4×, 8×; creative upscale with added detail; batch; progressive. For print (posters, books, exhibitions), digital (web, apps), concept presentation, and commercial assets.

Vary: Subtle tweaks or bold new directions; style transfer; composition and viewpoint changes. Control variation strength, preserve key features, guide with text, generate multiple variants. For concept exploration, style tests, iteration, and combining elements from variants.`
      },
      {
        title: 'Industry applications',
        content: `Art and design: Concept art (games, film, animation), illustration (books, magazines, ads), graphic design (posters, packaging, brand), and pure art exploration. Film and game: Character and environment design, props, storyboard assets. Ads and brand: Ad concepts, brand identity, social content, product imagery. Architecture and interior: Concept visualization, interior mood boards, landscape and material studies.`
      },
      {
        title: 'Technical specs',
        content: `Image: Default 1024×1024; upscale to 4096×4096; PNG, JPG, WEBP; sRGB, Adobe RGB. Performance: Minute-level generation; batch prompts; queue and priority; full history and versioning.`
      },
      {
        title: 'Professional workflow',
        content: `Creative: Define theme, style, and emotion; craft prompts; generate first drafts; explore with Vary; refine best direction; upscale to final resolution; light color and crop. Commercial: Brief from client; style research; concept proposals; iterate on feedback; deliver to spec; organize and archive assets.`
      },
      {
        title: 'Advanced tips',
        content: `Prompt structure: [Subject] + [Composition] + [Lighting] + [Style] + [Tech]. Style: movements (Baroque, Romantic, Expressionist), artist influence (“in the style of Van Gogh”), period (Renaissance, Victorian, Modern), culture (ukiyo-e, ink wash, Persian miniature). Composition: viewpoint (worm’s-eye, bird’s-eye, eye-level), focus (shallow/deep/selective), scale, visual flow. Color and emotion: color psychology, harmony (complementary, analogous, triadic), mood, season and time of day.`
      },
      {
        title: 'Quality control',
        content: `Auto: Composition and balance; style vs. description; resolution, noise, artifacts; novelty. Human: Artistic impact, style accuracy, commercial fit, cultural sensitivity.`
      },
      {
        title: 'Roadmap',
        content: `Higher resolution (8K+); 2D-to-3D; subtle motion; user-style training. In-image editing, style fusion, bulk customization. Education, enterprise, professional, and research editions.`
      },
      {
        title: 'Try Midjourney on FuseAITools',
        content: `Midjourney on FuseAITools redefines digital art creation—pro techniques in a simple, intuitive flow. Whether you’re an artist, designer, creative director, or enthusiast, you get the right tools in one place. Turn ideas into striking visual art.`
      }
    ]
  },
  seedream: {
    title: 'Seedream',
    category: 'Image',
    showCategory: false,
    introFullWidth: true,
    intro: 'Seedream on FuseAITools is ByteDance\'s image suite with eleven workflows: 5 Lite for text-to-image and image-to-image at Basic (2K) or High (3K), the premium 5 Pro tier with 5000-char prompts and 1K/2K resolution billing, the speed-first 5 Flash tier where 1K, 1.5K and 2K cost the same, and the latest 5.5 tier that adds background control and richer layer options with resolution-billed pricing. The newer families accept up to 10 reference images and add layer decomposition that splits one artwork into editable PNG layers. Pair with Seedance for ByteDance video workflows. Credits shown before each run. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'Seedream 5 Lite Text to Image', path: '/home/seedream/5-lite-text-to-image', description: 'Generate from text—prompt up to 2995 chars, Basic 2K or High 3K, aspect ratios 1:1 through 21:9.' },
      { name: 'Seedream 5 Lite Image to Image', path: '/home/seedream/5-lite-image-to-image', description: 'Edit 1–5 images with natural-language prompts—lighting, style transfer, or frame prep for Seedance video.' },
      { name: 'Seedream 5 Pro Text to Image', path: '/home/seedream/5-pro-text-to-image', description: 'Premium tier—prompts 4–5000 chars, 8 aspect ratios, 1K/2K resolution billed by resolution, PNG/JPEG output.' },
      { name: 'Seedream 5 Pro Image to Image', path: '/home/seedream/5-pro-image-to-image', description: 'Composite or restyle 1–10 reference images (JPEG/PNG/WebP, each ≤30MB) with a 5000-char prompt at 1K/2K.' },
      { name: 'Seedream 5 Pro Layer Decomposition', path: '/home/seedream/5-pro-layer-decomposition', description: 'Split exactly one source image into editable PNG layers; optional prompt with <bbox> coordinates, 1K/1.5K/2K.' },
      { name: 'Seedream 5 Flash Text to Image', path: '/home/seedream/5-flash-text-to-image', description: 'Speed lane—prompts 4–5000 chars, 8 aspect ratios, and 1K/1.5K/2K billed at one flat credit price.' },
      { name: 'Seedream 5 Flash Image to Image', path: '/home/seedream/5-flash-image-to-image', description: 'Fast edits across 1–10 references (each ≤30MB) with a 5000-char prompt; resolution required but priced identically.' },
      { name: 'Seedream 5 Flash Layer Decomposition', path: '/home/seedream/5-flash-layer-decomposition', description: 'Quick layer extraction from one image into PNG layers; auto-detect elements or target regions with <bbox> coordinates.' },
      { name: 'Seedream 5.5 Text to Image', path: '/home/seedream/5-5-text-to-image', description: 'Latest tier—prompts 5–5000 chars, 8 aspect ratios, background (auto/transparent/opaque) and 1K/1.5K/2K/3K billed by resolution (2K and 3K step up).' },
      { name: 'Seedream 5.5 Image to Image', path: '/home/seedream/5-5-image-to-image', description: 'Composite or restyle 1–10 references (each ≤10MB); aspect ratio optional with auto, resolution required and priced by tier (up to 3K).' },
      { name: 'Seedream 5.5 Layer Decomposition', path: '/home/seedream/5-5-layer-decomposition', description: 'Split one source (JPEG/PNG/WebP ≤10MB) into PNG layers; optional prompt ≤2000 with <bbox>, plus Max Images (2–100) and text recognition.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Text to Image (seedream-5-lite-text-to-image): Required prompt (max 2995 chars). Aspect ratio 1:1, 4:3, 3:4, 16:9, 9:16, 2:3, 3:2, 21:9. Quality Basic (2K) or High (3K).

Image to Image (seedream-5-lite-image-to-image): Required 1–5 image URLs (JPEG/PNG/WebP, max 10MB each) + prompt (max 2996 chars). Same aspect ratios and quality tiers as text-to-image.

Both workflows run on FuseAITools with credit-based pricing keyed to aspect ratio and quality.

5 Pro (three workflows): Text to Image and Image to Image require a prompt (4–5000 chars), aspectRatio (1:1, 4:3, 3:4, 16:9, 9:16, 2:3, 3:2, 21:9) and resolution (1K / 2K)—resolution is the billing dimension mapped to the pricing rule. Image to Image accepts 1–10 images (JPEG/PNG/WebP, each ≤30MB). Layer Decomposition takes exactly one PNG/JPEG source (≤30MB, 262,144–36,000,000 total pixels, aspect 1:16–16:1) with an optional prompt supporting <bbox>x1 y1 x2 y2</bbox> coordinates, and returns a base image plus PNG layers at 1K / 1.5K / 2K.

5 Flash (three workflows): identical control surface to 5 Pro—4–5000 char prompts, 8 aspect ratios, 1–10 references, layer decomposition—but 1K, 1.5K and 2K share one credit price, so resolution can be raised without a cost penalty. The field remains mandatory (no implicit default).

5.5 (three workflows): ByteDance's latest tier. Text to Image requires a prompt (5–5000), aspectRatio (8 options) and resolution (1K / 1.5K / 2K / 3K)—resolution is the billing dimension, with 1K and 1.5K priced equal and 2K and 3K stepping up. Image to Image accepts 1–10 references (JPEG/PNG/WebP, each ≤10MB) with an optional aspectRatio that also supports auto, and shares the 1K–3K billing tiers. Both add a background control (auto / transparent / opaque; transparent requires PNG). Layer Decomposition takes one JPEG/PNG/WebP source (≤10MB) with an optional prompt (≤2000, <bbox>-capable) plus Max Images (2–100) and a text-recognition toggle, returning a base image and PNG layers at 1K / 1.5K / 2K (no 3K).`,
      },
      {
        title: 'Workflow',
        content: `Text to image: write a detailed prompt → pick aspect ratio and Basic/High quality → generate → download from history.

Image to image: upload 1–5 images → describe the edit (lighting, style, details) → set ratio and quality → generate.

ByteDance creative pipeline: create or refine stills in Seedream, then animate in Seedance (v1 Lite I2V, 1.5 Pro, or Seedance 2 first/last frame modes).

5 Pro / 5 Flash: write a prompt (4–5000) → choose one of 8 aspect ratios → set resolution (1K/2K on Pro, 1K/1.5K/2K on Flash) and optional PNG/JPEG output → generate. For image-to-image upload 1–10 references first. For layer decomposition upload exactly one source image, optionally describing or boxing the elements to extract, then download the base plus each PNG layer from the result grid.

When to pick which: 5 Lite for 3K output and ratio-based pricing, 5 Pro for maximum fidelity plus layers, 5 Flash for high-volume drafting at a flat resolution price.

All workflows run in the browser—no local GPU required.`
      },
      {
        title: 'Try Seedream on FuseAITools',
        content: `Seedream on FuseAITools spans three tiers—5 Lite for flexible 2K/3K generation and editing, 5 Pro for premium hero assets with 10-image references and editable layer decomposition, and 5 Flash for bulk drafting where 1K, 1.5K and 2K cost the same credits. Open any workflow above and start creating. New users receive 10 free credits on sign-up.`
      }
    ]
  },
  qwen: {
    title: 'Qwen',
    category: 'Image',
    showCategory: false,
    introFullWidth: true,
    intro: 'Qwen on FuseAITools is Alibaba\'s image generation and editing suite: v1 Classic with full parameter control (steps, guidance, acceleration) across three workflows, Z-Image for fast aspect-ratio T2I, v2 for streamlined generation, v2.1 with transparent backgrounds and multi-image references, and v3 / v3 Pro with smart prompt rewriting. Twelve workflows cover text-to-image, image-to-image, and image editing. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'Qwen v1 · Text to Image', path: '/home/qwen/text-to-image', description: 'Generate from prompts up to 5000 chars—6 size presets, steps 2–250, guidance 0–20, acceleration, negative prompt, seed, PNG/JPEG.' },
      { name: 'Qwen v1 · Image to Image', path: '/home/qwen/image-to-image', description: 'Transform a reference image with denoising strength 0–1 and full parameter control—steps, guidance, seed, acceleration, safety checker.' },
      { name: 'Qwen v1 · Image Edit', path: '/home/qwen/image-edit', description: 'Edit image elements via natural language—prompts up to 2000 chars, 1–4 outputs, steps 2–49, sync mode, guidance, safety checker.' },
      { name: 'Qwen · Z-Image', path: '/home/qwen/z-image', description: 'Fast text-to-image with 5 aspect ratios (1:1, 4:3, 3:4, 16:9, 9:16). Prompts up to 1000 chars; 3–15s generation—no advanced parameters.' },
      { name: 'Qwen v2 · Text to Image', path: '/home/qwen/v2-text-to-image', description: 'Streamlined T2I with 5 aspect ratios (1:1–16:9), prompt up to 800 chars, seed control, PNG/JPEG output.' },
      { name: 'Qwen v2 · Image Edit', path: '/home/qwen/v2-image-edit', description: 'Upload a reference image and edit with prompts up to 800 chars—8 aspect ratios including 21:9 ultra-wide.' },
      { name: 'Qwen v2.1 · Text to Image', path: '/home/qwen/v21-text-to-image', description: 'Prompts up to 5000 chars, 9 aspect ratios (up to 9:21), 1K/2K resolution, real transparent background, PNG/WebP/JPEG output—billed by resolution.' },
      { name: 'Qwen v2.1 · Image to Image', path: '/home/qwen/v21-image-to-image', description: 'Upload 1–10 reference images plus a prompt; optional black/white mask for local repaint. Auto aspect follows the first image; 1K/2K billed by resolution.' },
      { name: 'Qwen v3 · Text to Image', path: '/home/qwen/v3-text-to-image', description: 'Smart prompt rewriting (promptExtend), negative prompt up to 5000 chars, 8 image sizes, 1K/2K resolution, PNG/JPEG—billed by resolution.' },
      { name: 'Qwen v3 · Image to Image', path: '/home/qwen/v3-image-to-image', description: 'Up to 3 input images (≤10MB each) with prompt-led transformation, smart rewriting, negative prompt, and 1K/2K resolution.' },
      { name: 'Qwen v3 Pro · Text to Image', path: '/home/qwen/v3-pro-text-to-image', description: 'Premium v3 tier for text-driven generation—same 5000-char prompt control, 8 sizes, 1K/2K resolution, and promptExtend rewriting.' },
      { name: 'Qwen v3 Pro · Image to Image', path: '/home/qwen/v3-pro-image-to-image', description: 'Premium v3 tier for image-driven editing—1–3 reference images, negative prompt, seed control, and PNG/JPEG output.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `v1 Classic (three workflows): Text to Image with 5000-char prompts, 6 size presets (square through landscape 16:9), inference steps 2–250, guidance 0–20, acceleration none/regular/high, negative prompt, seed, safety checker, PNG/JPEG output. Image to Image transforms one reference image with denoising strength 0–1 plus full parameter set. Image Edit edits specific elements (prompt ≤2000 chars), 1–4 outputs, sync mode, steps 2–49.

Z-Image: Fast T2I with 5 aspect ratios (1:1, 4:3, 3:4, 16:9, 9:16), prompts ≤1000 chars, simplified workflow with no advanced parameters. Generation 3–15 seconds.

v2 (two workflows): Text to Image with 5 aspect ratios (1:1, 3:4, 4:3, 9:16, 16:9), prompts ≤800 chars, seed control. Image Edit with 8 aspect ratios including 21:9, prompts ≤800 chars plus one image URL.

v2.1 (two workflows): Text to Image with 9 aspect ratios (1:1 through 9:21), 5000-char prompts, 1K/2K resolution (billed by resolution), opaque/transparent background, PNG/WebP/JPEG output, enhancePrompt toggle and seed. Image to Image accepts 1–10 reference images (order = prompt references) plus an optional black/white mask for local-edit repaints; aspect supports auto.

v3 / v3 Pro (four workflows): 5000-char prompts with promptExtend smart rewriting, optional negative prompt (≤5000), 8 image sizes (1:1–21:9, default 16:9), 1K/2K resolution, PNG/JPEG output, seed 0–2147483647. Text to Image generates from prompts; Image to Image accepts 1–3 input images (≤10MB each). Pro is the premium tier with the same control surface.`,
      },
      {
        title: 'Workflow',
        content: `v1 Classic: Write prompt → choose size and parameters → generate → iterate with adjusted seed or guidance. For I2I: upload image → set strength → generate. For edit: upload image → describe change → choose outputs → generate.

Z-Image: Write prompt → pick aspect ratio → generate in 3–15s.

v2: Write prompt (≤800 chars) → choose aspect ratio → generate. For v2 edit: upload image + prompt → set ratio → generate.

v2.1: Write prompt (≤5000) → pick aspect ratio (9 options) → choose 1K/2K resolution and background/format. For image-to-image: upload 1–10 references (optionally one mask for local repaint) → prompt → auto or fixed ratio → generate.

v3 / v3 Pro: Write prompt (≤5000) → keep promptExtend on for smart rewriting → optional negative prompt → pick image size and 1K/2K → generate. For image-to-image: upload 1–3 images first.

When to pick which: Use v1 Classic for full creative control and long prompts; Z-Image for rapid ideation with format compliance; v2 for streamlined generation with modern quality; v2.1 when you need transparent backgrounds, WebP output, multi-image references or masked local edits; v3 / v3 Pro for prompt rewriting plus negative-prompt control.`,
      },
      {
        title: 'Try Qwen on FuseAITools',
        content: 'Qwen on FuseAITools delivers image generation and editing across four tiers—v1 Classic for power users, Z-Image for speed, v2/v2.1 for transparent backgrounds and multi-image references, and v3 / v3 Pro for smart prompt rewriting with negative-prompt control. Open any workflow above and start creating. New users receive 10 free credits on sign-up.'
      }
    ]
  },
  grok: {
    title: 'Grok',
    category: 'Image & Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'Grok Imagine is xAI\'s multimodal image and video generation model that converts text or images into short visual outputs with coherent motion and synchronized audio.',
    features: [
      { name: 'Text to Image', path: '/home/grok/text-to-image', description: 'Model fixed to grok-imagine-text-to-image. Prompt required (max 5000). Aspect ratio options: 2:3, 3:2, 1:1, 16:9, 9:16.' },
      { name: 'Image to Image', path: '/home/grok/image-to-image', description: 'Model fixed to grok-imagine-image-to-image. image_urls required (upload first), supports JPEG/PNG/WEBP with max 10MB per image. Prompt optional.' },
      { name: 'Image 2.0 Text to Image', path: '/home/grok/image-2-0-text-to-image', description: 'Model fixed to grok-imagine-image-2-0-text-to-image. xAI newest still-image model. Prompt required (max 8000); aspect ratio required (1:1, 2:3, 3:2, 16:9, 9:16). Flat per-image credits.' },
      { name: 'Image 2.0 Edit', path: '/home/grok/image-2-0-image-edit', description: 'Model fixed to grok-imagine-image-2-0-image-edit. Restyle 1-5 reference images; imageUrls required (max 5). Prompt optional (max 8000); aspect ratio required (1:1, 2:3, 3:2, 16:9, 9:16, auto).' },
      { name: 'Image 2.0 Segment Edit', path: '/home/grok/image-2-0-segment-edit', description: 'Model fixed to grok-imagine-image-2-0-segment-edit. Refines a prior Image 2.0 text-to-image task. taskId required (from your history via extend-list); prompt required (max 65000); maskIndexs optional (0-based segment indexes).' },
      { name: 'Text to Video', path: '/home/grok/text-to-video', description: 'Model fixed to grok-imagine-text-to-video. Prompt required (max 5000). Configure aspect ratio, mode, duration (6-30s slider), and resolution (480p/720p/1080p); billed per second.' },
      { name: 'Image to Video', path: '/home/grok/image-to-video', description: 'Model fixed to grok-imagine-image-to-video. Supports optional prompt and image_urls (up to 7). Configure mode, duration, resolution, and aspect ratio.' },
      { name: 'Video 1.5 Preview', path: '/home/grok/video-1-5-preview', description: 'Model fixed to grok-imagine-video-1-5-preview. Unified entry: no image_urls = text-to-video, image_urls (up to 7) = image-to-video. Prompt optional (max 4096); aspect ratio includes auto (ignored on a single image); duration 1-15s; resolution 480p/720p billed per second; NSFW toggle.' },
      { name: 'Upscale', path: '/home/grok/upscale', description: 'Model fixed to grok-imagine-upscale. Requires a completed task_id from Grok generation; pick a target Resolution 720p or 1080p (submits scene upscale-720p/upscale-1080p). 720p source locks to 1080p; 1080p source unsupported. Credits match source resolution + duration + target.' },
      { name: 'Extend', path: '/home/grok/extend', description: 'Model fixed to grok-imagine-extend. Requires task_id and prompt, with configurable extend_at, extend_times (6/10), and resolution.' }
    ],
    sections: [
      {
        title: 'Platform philosophy',
        content: `One model, two creative lanes: Grok Imagine unifies image generation and short video generation in one workflow. You can start from text, start from an image, or continue an existing result with upscale and extend.

Control with simplicity: Grok keeps parameter design compact but practical—aspect ratio, motion mode, duration, and resolution are enough for most social, marketing, and prototype scenarios without overloading the UI.`
      },
      {
        title: 'Core capabilities',
        content: `Text to Image

Model: grok-imagine-text-to-image (fixed)
Prompt: Required, up to 5000 characters
Aspect ratio: 2:3, 3:2, 1:1, 16:9, 9:16
Use cases: Concept art, ad key visuals, social thumbnails, product mockups.

Image to Image

Model: grok-imagine-image-to-image (fixed)
Prompt: Optional
image_urls: Required; JPEG/PNG/WEBP, max 10MB each
Use cases: Style transfer, visual iteration, brand-consistent variations.

Image 2.0 Text to Image

Model: grok-imagine-image-2-0-text-to-image (fixed)
Prompt: Required, up to 8000 characters
Aspect ratio: Required (1:1, 2:3, 3:2, 16:9, 9:16)
Use cases: Highest-fidelity xAI stills with flexible framing; hero visuals and detailed scenes.

Image 2.0 Edit

Model: grok-imagine-image-2-0-image-edit (fixed)
imageUrls: Required, 1-5 reference images
Prompt: Optional, up to 8000 characters
Aspect ratio: Required (1:1, 2:3, 3:2, 16:9, 9:16, auto)
Use cases: Multi-reference restyling and compositing with auto or explicit framing.

Image 2.0 Segment Edit

Model: grok-imagine-image-2-0-segment-edit (fixed)
taskId: Required, chosen from your grok-imagine-image-2-0-text-to-image history (via extend-list)
Prompt: Required, up to 65000 characters
maskIndexs: Optional, 0-based segment indexes to target specific regions (omit to edit the whole image)
Use cases: Region-precise refinement of a prior generation without starting over.

Text to Video

Model: grok-imagine-text-to-video (fixed)
Prompt: Required, up to 5000 characters
Parameters: aspect_ratio, mode (fun/normal/spicy), duration (6-30s slider), resolution (480p/720p/1080p)
Use cases: Motion concepts, short promos, social clips, storyboard previews.

Image to Video

Model: grok-imagine-image-to-video (fixed)
Prompt: Optional
image_urls: Optional, up to 7 images
Parameters: aspect_ratio, mode, duration, resolution
Use cases: Animate posters/illustrations, product hero animation, before-after reveal clips.

Video 1.5 Preview

Model: grok-imagine-video-1-5-preview (fixed)
Prompt: Optional, up to 4096 characters
image_urls: Optional, up to 7 images (no images = text-to-video; with images = image-to-video)
Parameters: aspect_ratio (includes auto; ignored on a single image), duration (1-15s slider), resolution (480p/720p, billed per second), nsfw_checker
Use cases: One endpoint for quick text- or image-driven drafts; unified preview before committing to a dedicated mode.

Upscale

Model: grok-imagine-upscale (fixed)
task_id: Required, from completed Grok generation
target scene: upscale-720p / upscale-1080p (shown as Resolution 720p / 1080p); 720p source locks to 1080p, 1080p source unsupported
Use cases: Final-output enhancement before publishing or client delivery.

Extend

Model: grok-imagine-extend (fixed)
task_id: Required
prompt: Required
Parameters: extend_at, extend_times (6/10), resolution (480p/720p)
Use cases: Continue successful shots, add ending beats, expand narrative timing.`
      },
      {
        title: 'Use cases',
        content: `Creator workflows: Turn one idea into a full asset chain—key image -> animated clip -> upscale -> extended variant.

Marketing and ads: Produce fast campaign materials for product launches, seasonal activities, and paid social creatives.

E-commerce content: Build product hero images, lightweight motion ads, and platform-specific short videos.

Education and explainers: Create visual examples from text instructions, then extend or refine with image/video modes.

Rapid prototyping: Validate visual direction in minutes before entering heavy production pipelines.`
      },
      {
        title: 'Technical performance',
        content: `Prompt support: Up to 5000 characters in key prompt-driven modes.

Image input formats: JPEG, PNG, WEBP; max 10MB per image.

Video controls: Text/image to video use a 6-30s duration slider at 480p/720p/1080p (billed per second); extend uses 6s or 10s at 480p/720p. Video 1.5 Preview uses a 1-15s slider at 480p/720p (billed per second) with an auto aspect option. Aspect ratio options include portrait, square, and widescreen.

Motion behavior: fun / normal / spicy modes for different movement intensity.

Output delivery: Generated media is returned as downloadable URLs suitable for preview and publishing workflows.`
      },
      {
        title: 'Workflow',
        content: `Image-first flow: Text to Image or Image to Image -> pick best variant -> optional Upscale -> export.

Video-first flow: Text to Video or Image to Video -> choose motion mode and duration -> preview -> optional Extend -> export.

Iterative production: Reuse successful prompts and task IDs, then branch into multiple variants for A/B testing.

Team handoff: Use task IDs and fixed model endpoints to keep generation reproducible across teammates.`
      },
      {
        title: 'Optimization tips',
        content: `Prompt quality: Describe subject, environment, camera language, and timing explicitly for better motion coherence.

Mode selection: Use normal as baseline; fun for creative reinterpretation; spicy for stronger dynamics when compatible.

Resolution strategy: Use 480p for fast drafts and iteration; 720p for balanced quality; 1080p for final HD deliverables.

Duration strategy: With the 6-30s slider, keep 6-8s for punchy loops and ad snippets and 10s+ for clearer scene progression and storytelling; cost scales per second.

Extend planning: Set extend_at at a visually stable frame and use continuation-focused prompts to reduce jump cuts.`
      },
      {
        title: 'Platform advantages',
        content: `Unified image + video stack: No tool switching between still generation and short-motion generation.

Fixed model endpoints: Predictable behavior and easier API governance.

Practical controls: Small parameter surface with high day-to-day usability.

Scalable output paths: Supports direct generation, enhancement (upscale), and continuation (extend) in one suite.

Best for: Growth teams, social creators, designers, indie makers, and product teams needing fast visual iteration.`
      },
      {
        title: 'Try Grok on FuseAITools',
        content: `Grok on FuseAITools gives you a complete visual pipeline from static images to short videos, then quality enhancement and timeline extension—all under one model family. If you need fast iteration with practical controls and production-ready exports, Grok is a strong default choice.`
      }
    ]
  },
  suno: {
    title: 'Suno',
    category: 'Audio',
    showCategory: false,
    introFullWidth: true,
    intro: 'Suno turns text and creative ideas into full music: generate new songs from descriptions, extend existing clips, add instrumentals or vocals, and create cover-style versions from uploaded audio. Newer models support more natural dynamics and a wider emotional range. Use Suno on FuseAITools for film scoring, demos, and creative music production—all in one place.',
    features: [
      { name: 'Music Generation', path: '/home/suno/generate', description: 'Create full tracks from text: genre, mood, structure, and 50+ styles with BPM and key control.' },
      { name: 'Music Extension', path: '/home/suno/extend', description: 'Extend tracks while keeping structure; add variations, transitions, and peak development.' },
      { name: 'Audio Cover', path: '/home/suno/upload-cover', description: 'Reimagine songs: style shift, re-arrangement, emotion reshape, and cross-language adaptation.' },
      { name: 'Audio Expansion', path: '/home/suno/upload-extend', description: 'Turn short clips into full pieces with structure, orchestration, and emotional arc.' },
      { name: 'Accompaniment', path: '/home/suno/add-instrumental', description: 'Add harmony, drums, counter-melody, and atmosphere tailored to your lead.' },
      { name: 'Vocal Generation', path: '/home/suno/add-vocals', description: 'Generate singing in multiple styles, languages, and with natural expression and effects.' }
    ],
    sections: [
      {
        title: 'Platform core value',
        content: `Creative democratization: Create professional music without music theory; full pipeline from idea to finished track; diverse styles across genres and cultures; precise emotional expression.

Technical edge: Multimodal understanding of emotion and imagery in text; strong harmony, rhythm, and structure; natural dynamics and emotional arcs; accurate style adaptation and learning.`
      },
      {
        title: 'Core features',
        content: `Music Generation: From text to full tracks. Specify genre (pop, rock, jazz, classical, electronic, 50+), mood, structure (intro, verse, chorus, bridge, outro), and instruments. Control BPM (60–200), key and mode, harmony complexity, and time signatures (4/4, 3/4, 6/8).

Music Extension: Lengthen tracks while preserving structure; add variations, transitions, and peak development; keep style, motifs, and emotion consistent with balanced dynamics.

Audio Cover: Style conversion, re-arrangement (modern or retro), emotion reshape, cross-language adaptation. For licensed adaptations, brand music, film scoring, and personal expression.

Audio Expansion: Develop short clips into full works—motif development, structure, orchestration, emotional arc. Use for idea completion, sample-based creation, sound design, and experimental music.

Accompaniment: Harmony from melody, style-appropriate drums and rhythm, counter-melodies, and ambient beds. Style-aware, dynamic following, spatial and complexity control.

Vocal Generation: Multiple singing styles (pop, classical, folk, rap), emotion control, natural harmonies, multi-language. Control range, timbre, techniques (vibrato, slides, falsetto), and basic mix effects.`
      },
      {
        title: 'Industry applications',
        content: `Film and game: Theme songs, scene scoring, character themes, dynamic music systems. Ads and brand: Ad music, brand jingles, retail and event music. Independent creators: Idea sparking, demo production, arrangement learning, remote collaboration. Education and therapy: Music theory and creation teaching, therapeutic music, cognitive training, creative expression tools.`
      },
      {
        title: 'Technical specs',
        content: `Audio: 44.1kHz / 48kHz; 16bit / 24bit; WAV, MP3, FLAC, AAC; mono, stereo, 5.1. Generation: 30s to 5 minutes; minute-level turnaround; multiple variants per prompt; batch support.`
      },
      {
        title: 'Professional workflow',
        content: `Standard: Define emotion, style, and use; describe in text; set BPM, key, duration; generate 30s preview; refine; full-length generation; export and light post. Professional: Concept with team; style research; batch generation and A/B; edit and mix in DAW; client feedback; final delivery to spec.`
      },
      {
        title: 'Advanced tips',
        content: `Prompt structure: [Mood] + [Genre] + [Instruments] + [Structure] + [Tech]. Specify progressions, rhythm, dynamics, and timbre. Style: era (80s, 90s, modern), region, artist influence, production character. Emotion: base mood, development arc, moment emphasis, cultural nuance.`
      },
      {
        title: 'Quality control',
        content: `Auto: Harmony, rhythm, structure checks; technical params; style vs. description; emotion accuracy. Human: Creative fulfillment, emotional impact, commercial fit, cultural sensitivity.`
      },
      {
        title: 'Roadmap',
        content: `Longer works and album-length generation; real-time and interactive generation; multi-track editing; user-style training. Lyrics generation, mix and master tools, real-time collaboration. Education, therapy, enterprise, and pro-tier solutions.`
      },
      {
        title: 'Try Suno on FuseAITools',
        content: `Suno on FuseAITools redefines what’s possible in music creation—complex production becomes simple and intuitive. Whether you’re a pro, creator, or enthusiast, you’ll find the right tools and expression here. Turn ideas into full music with AI.`
      }
    ]
  },
  elevenlabs: {
    title: 'ElevenLabs',
    category: 'Audio',
    showCategory: false,
    introFullWidth: true,
    intro: 'ElevenLabs delivers studio-grade voice and audio: natural text-to-speech in many languages, fast Turbo models for real-time use, accurate speech-to-text, and professional sound-effect generation. AI audio isolation extracts vocals or instruments from mixed tracks. Use ElevenLabs on FuseAITools for narration, dubbing, accessibility, and sound design—all in one place.',
    features: [
      { name: 'Multilingual v2', path: '/home/elevenlabs/multilingual-v2', description: '29 languages, native-level prosody and emotion; dubbing, audiobooks, and training.' },
      { name: 'Turbo 2.5', path: '/home/elevenlabs/turbo-2-5', description: 'Sub-400ms latency for assistants, live translation, game NPCs, and streaming.' },
      { name: 'Speech to Text', path: '/home/elevenlabs/speech-to-text', description: '100+ languages, speaker diarization, timestamps, SRT/VTT/TXT for subtitles and notes.' },
      { name: 'Sound Effect v2', path: '/home/elevenlabs/sound-effect-v2', description: 'Generate pro sound effects from text: env, objects, abstract, transitions.' },
      { name: 'AI Audio Isolation', path: '/home/elevenlabs/audio-isolation', description: 'Extract vocals or instruments with minimal quality loss for stems and remixes.' }
    ],
    sections: [
      {
        title: 'Platform strengths',
        content: `Voice synthesis: Human-level naturalness; fine emotional control; 29 languages with native prosody; high-fidelity voice cloning from short samples.

Audio processing: Millisecond-scale latency; professional source separation; realistic acoustic environments; text-to-sound-effect generation.`
      },
      {
        title: 'Core features',
        content: `Multilingual v2: 29 languages and regional variants (e.g. US/UK English, Mandarin/Taiwan); domain terms and cultural nuance. Natural rhythm, emotion (joy, sadness, excitement, seriousness), age (child to elderly), and style (news, audiobook, business). For film dubbing, audiobooks, education, and corporate training.

Turbo 2.5: Sub-400ms end-to-end; high concurrency; real-time pace, tone, and emotion; edge-friendly. Use for virtual assistants, live translation, game NPCs, and live-stream interaction.

Speech to Text: 100+ languages, dialect and accent support, domain terms (medical, legal, tech), noise robustness. Auto punctuation and paragraphs, speaker diarization, word-level timestamps, SRT/VTT/TXT. For subtitles, meeting notes, content indexing, and accessibility.

Sound Effect v2: Natural-language descriptions; physics-based and abstract sounds; mood and atmosphere; layered effects. Environment, object, abstract (sci-fi, fantasy), and transition/UI sounds. Control pitch, duration, intensity, space; envelopes, filters, multi-layer mix; multiple output formats.

AI Audio Isolation: Clean vocal and instrument separation (drums, bass, guitar, keys); background and multi-source separation. High quality, phase preservation, noise suppression; real-time capable. For music production, karaoke, post-production, and archival restoration.`
      },
      {
        title: 'Industry solutions',
        content: `Film and media: Auto dubbing, ADR, custom ambience, bulk subtitling. Games: Character and narrator voice, interactive ambience, UI sounds, dynamic mix. Enterprise and education: Training voiceover, demo narration, meeting notes, accessibility. Creative and art: Sound design for film and art, music production, installation and experimental sound.`
      },
      {
        title: 'Technical specs',
        content: `Audio: Up to 192kHz; 16/24/32-bit; WAV, MP3, FLAC, AAC, OGG; mono, stereo, 5.1, 7.1. Performance: Real-time to minute-scale; enterprise concurrency; storage and management; 99.9% API availability.`
      },
      {
        title: 'Professional workflow',
        content: `Dubbing: Script and timecode; choose voice and emotion; set pace, tone, intensity; batch generate; review and adjust; edit and mix; sync to picture. Sound design: Define concept and mood; describe in text; generate variants; tune parameters; layer and mix; export to pro formats.`
      },
      {
        title: 'Advanced tips',
        content: `Emotion: Base mood, temporal variation, cultural fit, and style (e.g. news vs. storytelling). Voice: Brand voice, character voice, regional and scenario tuning. Sound design: Physical modeling, abstract synthesis, emotion-to-sound mapping, 3D spatial design.`
      },
      {
        title: 'Quality control',
        content: `Auto: Naturalness, clarity, emotion accuracy; STT accuracy and recall; separation purity; sound-effect fit. Human: Emotion accuracy, technical standards, cultural suitability, commercial readiness.`
      },
      {
        title: 'Roadmap',
        content: `Richer emotion and real-time interaction; multimodal (voice, text, image); user-custom voice models. Singing synthesis, voice conversion, historical audio repair, 3D audio. Vertical solutions: healthcare, education, enterprise, and full API/developer support.`
      },
      {
        title: 'Try ElevenLabs on FuseAITools',
        content: `ElevenLabs on FuseAITools redefines voice and audio creation—pro tools in a simple workflow. Whether you make film, games, training, or art, you get the right audio solution in one platform. Turn ideas into professional audio.`
      }
    ]
  },
  'seed-audio': {
    title: 'SeedAudio',
    category: 'Audio',
    showCategory: false,
    introFullWidth: true,
    intro: 'SeedAudio on FuseAITools is the ByteDance Seed Audio 1.5 family—four audio workflows in one entry: Text to Audio turns a quoted script into performed sound with up to 6 voice references or a scene image; Video to Audio scores an uploaded clip; Video Dubbing re-voices a Chinese or English video into 30 languages with original timing; Audio Separation splits a track into dialogue, effects and music. Everything bills a per-second rate multiplied by duration. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'Text to Audio', path: '/home/seed-audio/text-to-audio', description: 'Prompt required (≤10000 chars, spoken lines in quotes). Optional ≤6 reference voices OR one scene image (mutually exclusive). MP3/WAV. Billed per second × 1–3600s.' },
      { name: 'Video to Audio', path: '/home/seed-audio/video-to-audio', description: 'Required prompt + MP4/MOV video (4–360s, ≤200MB); optional ≤6 reference voices. Generates voiceover, dialogue and music against the picture. Billed per second of the clip.' },
      { name: 'Video Dubbing', path: '/home/seed-audio/video-dubbing', description: 'Required video (source speech Chinese or English, auto-detected) + target language from 30 codes. Re-voiced track keeps original timing. Billed per second, no prompt needed.' },
      { name: 'Audio Separation', path: '/home/seed-audio/audio-separation', description: 'Required MP3/WAV (2–360s, ≤90MB); optional prompt for custom stems—empty splits into dialogue/vocals, effects and music. Billed per second of the input.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Text to Audio (seed-audio-1-5-text-to-audio): **prompt required, ≤10000 chars**, with the words to be spoken written **in quotes**; **up to 6 reference voice URLs** or **one scene reference image**—never both. **duration (1–3600s)** is a required billing input; output mp3/wav.

Video to Audio (seed-audio-1-5-video-to-audio): required **prompt + videoUrl** (MP4/MOV, 4–360s, ≤200MB), optional **≤6 reference voices** for the cast. Billed per second of the uploaded clip.

Video Dubbing (seed-audio-1-5-video-dubbing): required **videoUrl** + **targetLanguage** (zh, en, ja, ko, de, fr, it, ru, nl, pl, tr, sv, cs, hu, el, ro, hi, th, id, vi, ms, fil, fi, da, no, ar, es-ES, es-MX, pt-PT, pt-BR). Source speech must be Chinese or English and is auto-detected; no prompt field.

Audio Separation (seed-audio-1-5-audio-separation): required **audioUrl** (MP3/WAV, 2–360s, ≤90MB) + optional **prompt** describing the split; without one you get dialogue/vocals, sound effects and music stems.`
      },
      {
        title: 'Workflow',
        content: `Pick a tab on the Seed Audio entry. For narration, write the script with lines in quotes, attach voice references (or a scene image), set the expected seconds, and generate. For an existing cut, upload the video and either score it (video-to-audio, prompt-guided) or dub it into one of 30 languages. For post-production, drop a track into audio-separation to pull stems. Every button shows per-second × duration before you submit; failed generations do not consume credits.`
      },
      {
        title: 'Try SeedAudio on FuseAITools',
        content: `Open Text to Audio, Video to Audio, Video Dubbing or Audio Separation from the tabs—uploads read their own duration into the billing field automatically. MP3 or WAV output, credits billed per second. See pricing for member discounts and top-ups.`
      }
    ]
  },
  veo3: {
    title: 'Veo 3',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'Google Veo 3 is Google\'s next-generation high-quality video generation model, built for cinematic-quality output. It combines advanced AI with fine motion control to deliver professional video for ads, social content, and film pre-visualization. Use Veo 3 on FuseAITools for text-to-video, first-and-last frame animation, reference-image-to-video, and video extension—all with 1080p output and flexible creative control.',
    features: [
      { name: 'Text to Video', path: '/home/veo3/text-to-video', description: 'Generate high-quality video from text with full creative control: style, motion, duration, and 1080p output.' },
      { name: 'First & Last to Video', path: '/home/veo3/first-and-last-to-video', description: 'Provide start and end frames; Veo 3 intelligently generates the in-between motion with smooth transitions.' },
      { name: 'Reference to Video', path: '/home/veo3/reference-to-video', description: 'Animate a single reference image into video while preserving style, characters, and environment.' },
      { name: 'Extend', path: '/home/veo3/extend', description: 'Extend existing clips with coherent extra seconds while keeping style and content consistency.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Text to Video: Create video from written descriptions with precise style control (cinematic, animation, documentary), dynamic motion (camera moves, object speed, rhythm), custom duration, and 1080p resolution. Ideal for ads, social shorts, product demos, and concept visualization.

First & Last to Video: Supply start and end frames; the model generates the motion in between. It predicts motion paths, keeps visual style consistent, and produces smooth transitions—even with multiple moving objects. Use it for product demos, dynamic charts, process flows, and educational videos.

Reference to Video: Turn a single reference image into coherent video while preserving style, character and object consistency, and atmosphere. Great for character animation, bringing scenes to life, illustration animation, and brand storytelling.

Extend: Add seamless extra content to existing clips. The model maintains coherence, style, and smooth transitions, with multiple duration options. Use for lengthening shorts, expanding scenes, continuing stories, or completing content.

Model tiers: Standard (veo3), Fast (veo3_fast), and Lite (veo3_lite) are selected under Model Type—all three bill per video under the same pricing rule, each at its own credits rate. Reference to Video accepts the Fast and Lite tiers only.`
      },
      {
        title: 'Technical highlights',
        content: `Cinematic quality: 1080p output, realistic lighting and shadows, natural motion and physics, and detailed texture rendering.

Fine control: Camera control (push, pull, pan, tilt, aerial, dolly), motion parameters (speed curves, acceleration, trajectories), style presets (cinematic, animated, photorealistic, artistic), and timing (keyframes, rhythm).

Smart understanding: Deep scene understanding, physics-aware motion, emotional tone, and narrative coherence.`
      },
      {
        title: 'Who it’s for',
        content: `Creative professionals: Ad agencies for concept ads, film studios for pre-vis and storyboards, animation studios for concept validation, and social creators for high-quality content.

Businesses and brands: Marketing teams for product videos, training for how-to and educational content, PR for brand stories, and e‑commerce for product showcases.

Individual creators: YouTubers and TikTokers, digital artists, educators for teaching materials, and founders for product demos.`
      },
      {
        title: 'Typical workflow',
        content: `Define your concept (topic, style, duration), prepare inputs (text prompt, reference image, or video), set parameters (motion, style, resolution), generate a preview, refine as needed, then export the final 1080p video. Batch generation, saved presets, and versioning are supported for efficient production.`
      },
      {
        title: 'Technical specs',
        content: `Input: Text in multiple languages; images in JPG/PNG (e.g. 1920×1080 or higher); video in MP4 within duration limits.

Output: Up to 1080p (1920×1080), 24fps or 30fps, MP4 (H.264). Clip length typically from a few seconds up to 60 seconds. Optional watermark handling.`
      },
      {
        title: 'Use cases',
        content: `Advertising: Product launches, seasonal campaigns, A/B tests with different styles. Film and TV: Pre-vis, concept tests, VFX previews. Education: Explainer animations, training and how-to videos, dynamic course materials. Social media: Brand content, trend-based clips, and personalized video.`
      },
      {
        title: 'Quality and support',
        content: `Content is subject to safety and quality checks. Try Veo 3 on FuseAITools to turn ideas into professional video—whether for ads, social content, or film pre-visualization—with high quality and flexible control.`
      }
    ]
  },
  runway: {
    title: 'Runway',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'Runway on FuseAITools covers three linked video workflows: Generate short clips from text or a reference still (5s/10s at 720p/1080p), Extend a completed generate task with a continuation prompt, and Aleph to restyle uploaded footage while preserving motion. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'Runway Generate', path: '/home/runway/generate', description: 'Text-to-video or optional image-to-video—prompt ≤1800 chars, 5s/10s, 720p/1080p, five aspect ratios when no image.' },
      { name: 'Runway Extend', path: '/home/runway/extend', description: 'Continue a Runway Generate task with prompt ≤1000 chars at 720p/1080p—task ID from your generate history.' },
      { name: 'Runway Aleph', path: '/home/runway/aleph', description: 'Style-transform uploaded video (MP4/MOV/AVI, max 10MB) with prompts—optional reference image, seed, and six aspect ratios.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Generate (\`runway_generate\`): Required prompt (≤1800 characters); optional one reference image (JPG/PNG, max 10MB). Duration 5s or 10s; 720p/1080p (10s clips are 720p only). Aspect ratio 16:9, 4:3, 1:1, 3:4, 9:16 when no image. RULE pricing by duration + quality.

Extend (\`runway_extend\`): Task ID from completed Runway Generate jobs + prompt (≤1000). Output 720p/1080p; per-run credits.

Aleph (\`runway_aleph\`): Uploaded video URL + prompt; optional reference image, aspect ratio, seed, watermark (≤20 chars). Output length inherits source; per-run credits.`
      },
      {
        title: 'Workflow',
        content: `Typical pipeline: start with Generate (text or still → 5s/10s clip), use Extend to lengthen the same render from your task history, then optionally run Aleph on uploaded footage for style transfer. Extend only accepts tasks from Runway Generate—not arbitrary uploads or other tools.`
      },
      {
        title: 'Try Runway on FuseAITools',
        content: `Open Generate, Extend, or Aleph from the tabs—credits appear on each button before submission. No local GPU required. See pricing for member discounts and credit top-ups.`
      }
    ]
  },
  luma: {
    title: 'Luma',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'Luma Dream Machine on FuseAITools is a focused video modification workflow: upload a short clip (MP4/MOV/AVI, max 500MB, 10 seconds), describe visual changes in English, and receive a modified render—ideal for 3D-style tweaks and VFX experiments. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'Luma Video Modification', path: '/home/luma/generate', description: 'Upload video + English modification prompt—MP4/MOV/AVI up to 500MB and 10s; optional watermark; per-run credits (modelKey Luma).' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Video Modification (\`Luma\`): Required **English prompt** + uploaded **video URL**. Input formats: MP4, MOV, AVI—max **500MB**, max **10 seconds**. Optional watermark identifier. ONCE pricing per modification; credits shown on the Modify Video button.

Luma on FuseAITools is **not** text-to-video—use Seedance Text/Image to Video or Wan Text to Video to create clips from scratch, then optionally refine with Luma or other edit flows.`
      },
      {
        title: 'Workflow',
        content: `Prepare a short source clip (≤10s), upload it, write a detailed English description of the visual changes you want, then submit. Iterate from the output or pair with Seedance Image to Video / Wan 2.7 Video Edit when you need image-driven generation or edit-with-prompt controls.`
      },
      {
        title: 'Try Luma on FuseAITools',
        content: `Open Video Modification at /home/luma/generate—credits appear before you submit. No local GPU required. See pricing for member discounts and credit top-ups.`
      }
    ]
  },
  sora: {
    title: 'Sora',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'Sora is OpenAI\'s AI video generation model, supporting both text-to-video and image-to-video. It delivers realistic motion, physics consistency, with improved control over style, scene, and aspect ratio—ideal for creative apps and social media content.',
    features: [
      { name: 'Text to Video', path: '/home/sora/text-to-video', description: 'Create video from natural language with deep scene understanding, physics, timing, and style control.' },
      { name: 'Image to Video', path: '/home/sora/image-to-video', description: 'Animate static images while preserving composition, style, and detail.' },
      { name: 'Pro Text to Video', path: '/home/sora/pro-text-to-video', description: 'Pro-tier text-to-video: 4K+, longer duration (60s+), fine control, and batch variants.' },
      { name: 'Pro Image to Video', path: '/home/sora/pro-image-to-video', description: 'Commercial-grade image-to-video with brand consistency and multi-platform delivery.' },
      { name: 'Watermark Remover', path: '/home/sora/watermark-remover', description: 'Detect and remove watermarks with smart inpainting; batch processing supported.' },
      { name: 'Pro Storyboard', path: '/home/sora/pro-storyboard', description: 'Plan shots, timing, and transitions; dynamic preview, collaboration, and standard exports.' }
    ],
    sections: [
      {
        title: 'Platform architecture',
        content: `Multimodal AI: Deep scene understanding, physics-aware motion, strong temporal consistency, and precise style control.

Layered offering: Standard high-quality generation; Pro for higher fidelity; enterprise for custom and batch; plus post-production and planning tools (watermark removal, storyboard).`
      },
      {
        title: 'Core features',
        content: `Text to Video: Complex scene parsing, dynamic relationships, mood and atmosphere, and timing control. Controls: camera language (push, pull, pan, follow, aerial), motion paths, lighting (natural, artificial, special), and style presets (cinematic, documentary, animation, experimental).

Image to Video: Composition and style preservation, motion prediction, detail enhancement. Use for concept art, photo animation, illustration, and product stills.

Pro Text to Video: 4K+, 60s+ clips, finer parameters, batch variants; frame rate (24/30/60fps), HDR, professional codecs, metadata and timecode.

Pro Image to Video: Brand consistency, multi-platform specs, copyright and watermark handling, delivery standards. For brand content, product lines, corporate films, and training at scale.

Watermark Remover: Auto detection, inpainting, seamless removal, batch processing. For clean assets, rights compliance, brand uniformity, and localization.

Pro Storyboard: Shot planning, timing and transitions, dynamic preview, team comments. Industry formats, PDF/video/web export, versioning, and links to shoot plans and budgets.`
      },
      {
        title: 'Industry applications',
        content: `Ads and marketing: Concept tests, product demos, brand narrative, seasonal campaigns. Film and entertainment: Pre-vis, VFX preview, animation support, trailers and promo. Enterprise: Training at scale, product demos, corporate films, event highlights. Education: Concept explainers, step-by-step guides, historical and science demos.`
      },
      {
        title: 'Technical specs',
        content: `Standard: 1080p, up to ~10s. Pro: 1080p, up to ~15s (and longer in Pro tiers). Batch: up to ~10 variants per prompt. Speed: minutes to hours depending on complexity. Input: text (plain, Markdown, JSON), images (JPG, PNG, RAW up to 8K), video (MP4, MOV, ProRes for reference). Output: MP4, MOV, ProRes, GIF; storyboard as PDF, HTML, video; metadata as XML/JSON.`
      },
      {
        title: 'Professional workflow',
        content: `Concept and audience; plan with Pro Storyboard; generate with the right model; quality review; iterate; post (watermark removal, format); deliver. Team workflow: role-based access (director, producer, designer), frame-accurate comments, version comparison.`
      },
      {
        title: 'Advanced tips',
        content: `Prompts: [Scene] + [Subject] + [Action] + [Tech] + [Style]. Tech: camera (focal length, aperture, ISO, shutter), lighting (key, fill, back, ambient), motion curves (ease, linear, elastic), color (LUT, color space, gamma). Quality: auto checks (physics, consistency, composition, brand); human review for creative intent, emotion, business fit, and sensitivity.`
      },
      {
        title: 'Business value',
        content: `ROI: 70–90% time savings, lower cost (equipment, crew, location), faster creative testing, early risk mitigation. For agencies: faster concepts, more options, higher satisfaction, more capacity. For brands: lower cost, faster time-to-market, consistent quality, flexible updates.`
      },
      {
        title: 'Roadmap',
        content: `Longer video and multi-scene narrative; near real-time generation; user-specific style training. Audio generation, more languages, interactive editing, API ecosystem. Vertical solutions (e.g. healthcare, education, finance), on-prem deployment, compliance, and enterprise project and team features.`
      },
      {
        title: 'Try Sora on FuseAITools',
        content: `OpenAI Sora on FuseAITools gives you a full AI video stack—from concept tests to commercial production on one platform. Whether you’re a solo creator, agency, or enterprise, Sora provides the right tier and tools. Start with text or image and turn ideas into high-impact video.`
      }
    ]
  },
  wan: {
    title: 'Wan',
    category: 'Image & Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'Wan on FuseAITools is Alibaba\'s multimodal suite for image and video. Use Wan 2.6 for text, image, and video-to-video clips (5–15s, multi-shot, 720p/1080p), Wan 2.7 for director-style text-to-video, frame-controlled image-to-video, natural-language Video Edit, and R2V with up to five references—plus Wan 2.7 Image and Image Pro. Wan 3.0 unifies text, first/last frame, all-capability reference, file, and link into one entry with 2–30s clips at 480p/720p/1080p and per-second pricing. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'Wan 2.7 Image', path: '/home/wan/2-7-image', description: 'Text-to-image and image editing—optional up to 9 reference images, aspect ratios when generating from prompt only, batch n, 1K/2K, sequential mode, and advanced controls.' },
      { name: 'Wan 2.7 Image Pro', path: '/home/wan/2-7-image-pro', description: 'Same as Wan 2.7 Image with 4K output when no input image and sequential mode is off—built for hero assets and print-ready creatives.' },
      { name: 'Wan 2.6 Text to Video', path: '/home/wan/text-to-video', description: 'Prompt-only clips: 5/10/15s, 720p/1080p, single or multi-shot—fast social and storyboard previews.' },
      { name: 'Wan 2.6 Image to Video', path: '/home/wan/image-to-video', description: 'Upload stills (JPEG/PNG/WebP) plus a motion prompt—5/10/15s at 720p/1080p with multi-shot support.' },
      { name: 'Wan 2.6 Video to Video', path: '/home/wan/video-to-video', description: 'Upload footage and transform with a prompt—5 or 10s output at 720p/1080p (15s UI maps to 10s API).' },
      { name: 'Wan 2.7 Text to Video', path: '/home/wan/v2-7-text-to-video', description: 'Director-grade generation: 3–5000 char prompt, 2–15s, aspect ratios, optional audio and negative prompt.' },
      { name: 'Wan 2.7 Image to Video', path: '/home/wan/v2-7-image-to-video', description: 'First/last frame, reference clip, or driving audio with 2–15s output at 720p/1080p.' },
      { name: 'Wan 2.7 Video Edit', path: '/home/wan/v2-7-video-edit', description: 'Edit uploaded video with natural language—duration 0 (auto) or 2–10s, optional reference image.' },
      { name: 'Wan 2.7 R2V', path: '/home/wan/v2-7-r2v', description: 'Up to 5 combined reference images/videos, 2–10s clips—ensemble scenes with optional voice lock.' },
      { name: 'Wan 3.0 Video', path: '/home/wan/v3-0-video', description: 'Unified entry: text, first/last frame, all-capability reference (Image1/Video1/Audio1), file, and link—2–30s at 480p/720p/1080p with per-second pricing.' },
      { name: 'Wan 3.0 Prime Video', path: '/home/wan/v3-0-video-prime', description: 'High-speed tier of the Wan 3.0 unified entry—same five input modes and per-second pricing, distinct model key wan-3-0-video-prime.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Wan 2.7 Image (wan-2-7-image): Prompt up to 5000 characters (Chinese/English). Optional input_urls (up to 9). Without input images: aspect ratios 1:1, 16:9, 4:3, 21:9, 3:4, 9:16, 8:1, 1:8; resolution 1K/2K; n 1–4 (or 1–12 in sequential mode). Optional thinking mode, color palette, bbox regions, watermark, seed.

Wan 2.7 Image Pro (wan-2-7-image-pro): Same as Image plus 4K when no input image and sequential mode is off.

Wan 2.6 Text to Video (wan-2-6-text-to-video): Prompt 1–5000 characters. Duration 5/10/15s. Resolution 720p/1080p. Multi-shot on/off.

Wan 2.6 Image to Video (wan-2-6-image-to-video): Image URL(s) (min 256×256px; JPEG, PNG, WebP; max 10MB) + prompt. Duration 5/10/15s. Resolution 720p/1080p. Multi-shot on/off.

Wan 2.6 Video to Video (wan-2-6-video-to-video): Video URL (MP4, MOV, MKV; max 10MB) + prompt. Output duration 5 or 10s (15s selection maps to 10s). Resolution 720p/1080p. Multi-shot on/off.

Wan 2.7 Text to Video (wan-2-7-text-to-video): Prompt 3–5000 characters. Optional negative prompt and audio URL. Duration 2–15s. Resolution 720p/1080p. Aspect ratio 16:9, 9:16, 1:1, 4:3, 3:4. Prompt extend, watermark, seed.

Wan 2.7 Image to Video (wan-2-7-image-to-video): Prompt 3–5000; at least one of first frame, last frame, reference clip, or driving audio. Duration 2–15s. Resolution 720p/1080p.

Wan 2.7 Video Edit (wan-2-7-videoedit): Video URL + prompt 3–5000. Duration 0 or 2–10s. Resolution 720p/1080p. Optional reference image; audio setting auto or origin.

Wan 2.7 R2V (wan-2-7-r2v): Prompt 3–5000; up to 5 reference images/videos combined. Duration 2–10s. Optional first frame and reference voice; aspect ratio omitted when first frame is set.

Wan 3.0 Video (wan-3-0-video): Unified entry with five input modes—text (prompt required, ≤20000 chars), first/last frame, all-capability reference (≤10 images + ≤5 videos + ≤5 audio, cited as Image1/Video1/Audio1; input video total + duration ≤ 30s), file (≤1), and link (≤1, public page). Frames/references/file/link are mutually exclusive. Resolution 480p/720p/1080p; aspect ratio adaptive/16:9/4:3/1:1/3:4/9:16; duration 2–30s; optional audio track, NSFW checker, and seed (0–2147483647). Billed per second × resolution.

Wan 3.0 Prime Video (wan-3-0-video-prime): High-speed tier with the identical input contract and pricing logic as wan-3-0-video—only the model key differs.`
      },
      {
        title: 'Workflow',
        content: `Choose a version: Wan 2.6 for quick text/image/video-to-video clips with multi-shot; Wan 2.7 when you need frame control, natural-language edit, or multi-reference R2V.

Image: Open Wan 2.7 Image or Image Pro → write prompt → (optional) upload references → set resolution, batch, and advanced options → generate.

Wan 2.6 video: Pick Text to Video, Image to Video, or Video to Video → provide prompt and media → set duration, resolution, multi-shot → submit → download from history.

Wan 2.7 video: Pick Text to Video, Image to Video, Video Edit, or R2V → match required inputs (frames, footage, or references) → set duration and quality → submit → iterate with refined prompts.

Wan 3.0 video: One tab, five input modes—switch Text / First-Last Frame / Reference / File / Link in the form → cite materials as Image1/Video1/Audio1 in reference mode → set resolution, aspect ratio, and 2–30s duration → submit with per-second credit pricing.

All workflows run in the browser on FuseAITools with credit-based pricing—no local GPU required.`
      },
      {
        title: 'Try Wan on FuseAITools',
        content: `Wan on FuseAITools is your hub for Alibaba Wan image and video models. Start with Wan 2.7 Image / Image Pro for stills, use Wan 2.6 for fast multi-shot video from text, images, or footage, and step up to Wan 2.7 for editing and up-to-five-reference R2V. New users receive 10 free credits on sign-up—open any workflow card above or see pricing for credit packs.`
      }
    ]
  },
  'happy-horse': {
    title: 'HappyHorse',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'HappyHorse on FuseAITools delivers native audio-video generation across the v1 and v1.1 lines. v1 covers four workflows—text-to-video, image-to-video, reference-to-video (1–9 images), and video edit. v1.1 streamlines text, image, and reference generation with nine aspect ratios (adds 4:5, 5:4, 9:21, 21:9) and no seed. Clips run 3–15s at 720p/1080p with credits shown before each run. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'HappyHorse v1 Text to Video', path: '/home/happy-horse/v1-text-to-video', description: 'Prompt-only generation with native audio-video sync—3–15s, 720p/1080p, aspect ratios 16:9 through 3:4.' },
      { name: 'HappyHorse v1 Image to Video', path: '/home/happy-horse/v1-image-to-video', description: 'Animate one still image with optional prompt—3–15s at 720p/1080p.' },
      { name: 'HappyHorse v1 Reference to Video', path: '/home/happy-horse/v1-reference-to-video', description: '1–9 reference images with character1/2/3 placeholders in the prompt for consistent casts.' },
      { name: 'HappyHorse v1 Video Edit', path: '/home/happy-horse/v1-video-edit', description: 'Upload MP4/MOV and edit with natural language—0–5 optional references, audio auto or origin.' },
      { name: 'HappyHorse v1.1 Text to Video', path: '/home/happy-horse/v1-1-text-to-video', description: 'Prompt-only generation with native audio-video sync—3–15s, 720p/1080p, nine aspect ratios 16:9 through 21:9.' },
      { name: 'HappyHorse v1.1 Image to Video', path: '/home/happy-horse/v1-1-image-to-video', description: 'Animate one still image with optional prompt—3–15s at 720p/1080p, output follows the input ratio.' },
      { name: 'HappyHorse v1.1 Reference to Video', path: '/home/happy-horse/v1-1-reference-to-video', description: '1–9 reference images cited as [Image 1], [Image 2]… in the prompt, nine aspect ratios, no seed.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Text to Video (happyhorse-text-to-video): Required prompt (1–5000 chars). Duration 3–15s. Resolution 720p/1080p. Aspect ratio 16:9, 9:16, 1:1, 4:3, 3:4. Optional seed.

Image to Video (happyhorse-image-to-video): Exactly one image URL required. Optional prompt (max 5000). Duration 3–15s. Resolution 720p/1080p. Optional seed.

Reference to Video (happyhorse-reference-to-video): Required prompt plus 1–9 ordered reference images. Use character1, character2… in the prompt. Duration 3–15s. Resolution 720p/1080p. Aspect ratios same as text-to-video.

Video Edit (happyhorse-video-edit): Required video URL (MP4/MOV) and prompt. Optional 0–5 reference images. Resolution 720p/1080p. Audio setting auto or origin. Billing duration from source video (ceil seconds, API clamp 3–60s). Optional seed.

HappyHorse v1.1

Text to Video (happyhorse-1-1-text-to-video): Required prompt (1–5000 chars). Duration 3–15s. Resolution 720p/1080p. Aspect ratio 16:9, 9:16, 1:1, 4:3, 3:4, 4:5, 5:4, 9:21, 21:9. No seed (vendor rejects it).

Image to Video (happyhorse-1-1-image-to-video): Exactly one image URL required (field imageUrls). Optional prompt (max 5000). Duration 3–15s. Resolution 720p/1080p. No aspect ratio—output keeps the input frame ratio. No seed.

Reference to Video (happyhorse-1-1-reference-to-video): Required prompt plus 1–9 ordered reference images (field referenceImage). Cite them as [Image 1], [Image 2]… in the prompt. Duration 3–15s. Resolution 720p/1080p. Nine aspect ratios as text-to-video. No seed.`
      },
      {
        title: 'Workflow',
        content: `Choose a mode: text for scripted clips with aspect control, image for single-frame animation, reference for multi-subject consistency, or edit to transform existing footage.

Generate modes: write prompt → set duration/resolution (and aspect ratio if available) → submit → download from history.

Reference mode: upload images in order → reference them as character1, character2… in the prompt.

Video edit: upload source clip → describe changes → pick audio auto/origin → submit. Credits scale with source length.

All workflows run in the browser on FuseAITools with credit-based pricing—no local GPU required.`
      },
      {
        title: 'Try HappyHorse on FuseAITools',
        content: `HappyHorse v1 on FuseAITools is built for dialogue-driven and audio-synced video—social clips, ads, and quick edits in one hub. Start with text or image workflows, use reference mode for cast consistency, or open Video Edit for natural-language changes. New users receive 10 free credits on sign-up—open any workflow card above or see pricing for plans.`
      }
    ]
  },
  hailuo: {
    title: 'Hailuo',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'Hailuo 2.3 (MiniMax) on FuseAITools animates a single image with a text prompt—realistic motion, expressive characters, and cinematic visuals at 6s/10s and 768P/1080P. Choose Pro for highest fidelity or Standard for faster iteration. Image-to-video only; new users receive 10 free credits on sign-up.',
    features: [
      { name: 'Hailuo 2.3 Pro Image to Video', path: '/home/hailuo/image-to-video-pro', description: 'High-fidelity I2V—prompt ≤5000, one image (JPEG/PNG/WebP, max 10MB), 6s/10s, 768P/1080P (10s → 768P only).' },
      { name: 'Hailuo 2.3 Standard Image to Video', path: '/home/hailuo/image-to-video-standard', description: 'Same controls as Pro—balanced speed and quality for drafts and batch content.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Pro (\`hailuo-2-3-image-to-video-pro\`) and Standard (\`hailuo-2-3-image-to-video-standard\`): Required **prompt (≤5000)** + **one image URL** (JPEG/PNG/WebP, max 10MB). Duration **6s or 10s**; resolution **768P or 1080P** (**10s clips → 768P only**). RULE pricing by duration + quality (768p/1080p).

Both tiers are **image-to-video only**—for text-to-video use Seedance or Wan.`
      },
      {
        title: 'Workflow',
        content: `Upload a hero still (or create one with Seedream), write a motion/lighting prompt, pick Pro or Standard, set 6s/1080P for final HD or 10s/768P for longer social clips. Draft on Standard, re-run on Pro for deliverables.`
      },
      {
        title: 'Try Hailuo on FuseAITools',
        content: `Open Pro or Standard from the tabs—credits appear on Generate before submission. No local GPU required. See pricing for member discounts and credit top-ups.`
      }
    ]
  },
  kling: {
    title: 'Kling',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'Kling is the latest AI video generation model from Kuaishou Kling, designed for text-to-video and image-to-video creation. Compared to earlier versions, it features better prompt adherence, more fluid motion, consistent artistic styles, and realistic physics simulation. A fast Kling V3 Turbo tier delivers 3–15s text/image-to-video at 720p/1080p with simple per-second pricing, while Kling 3.0 Omni adds text/image/reference-to-video with up to 4K, native audio, smart/custom multi-shot, and reusable subject elements. Kling 3.0 Omni Video Transformation restyles one uploaded source clip, billed by its actual length. Kling 4.0 Flash adds keyframe and reference-to-video with prompts up to 8000 characters and 3–20s clips at 720p/1080p on a simple per-second rate, and the full Kling 4.0 tier extends both workflows to 3–30s, 4K with HDR, up to 8 ordered middle keyframes and voice references. Kling 4.0 Image brings the 4.0 generation to stills—one entry for text-to-image, image-to-image and subject referencing with prompts up to 20000 characters, 2K/4K/8K output and a series mode that renders up to 10 coherent images billed per image.',
    features: [
      { name: 'v2.5 Turbo I2V Pro', path: '/home/kling/v2-5-turbo-image-to-video-pro', description: 'Image-to-video with tail frame option, duration 5/10s, negative prompt, CFG scale. Max prompt 2500 characters.' },
      { name: 'v2.5 Turbo T2V Pro', path: '/home/kling/v2-5-turbo-text-to-video-pro', description: 'Text-to-video with aspect ratio 16:9, 9:16, 1:1; duration 5/10s; negative prompt and CFG scale.' },
      { name: 'V3 Turbo Text to Video', path: '/home/kling/v3-turbo-text-to-video', description: 'Fast text-to-video—prompt up to 2500 chars, 3–15s slider, aspect 1:1/16:9/9:16, 720p/1080p, per-second pricing.' },
      { name: 'V3 Turbo Image to Video', path: '/home/kling/v3-turbo-image-to-video', description: 'Animate one image (≤10MB) with a prompt—3–15s, 720p/1080p, output follows the input frame, per-second pricing.' },
      { name: '2.6 Text to Video', path: '/home/kling/v2-6-text-to-video', description: 'Text-to-video with sound on/off, aspect ratio 1:1/16:9/9:16, duration 5/10s.' },
      { name: '2.6 Image to Video', path: '/home/kling/v2-6-image-to-video', description: 'Image-to-video with sound, duration 5/10s. Single image input.' },
      { name: '2.6 Motion Control', path: '/home/kling/v2-6-motion-control', description: 'Reference image + reference video; character orientation (image/video); 720p/1080p.' },
      { name: '3.0 Motion Control', path: '/home/kling/v3-0-motion-control', description: 'Reference image + reference video; optional prompt; std/pro mode; character orientation and background source.' },
      { name: 'AI Avatar Standard', path: '/home/kling/ai-avatar-standard', description: 'Avatar image + audio to talking-head video. Prompt max 5000 characters.' },
      { name: 'AI Avatar Pro', path: '/home/kling/ai-avatar-pro', description: 'High-quality avatar image + audio to talking-head video. Prompt max 5000 characters.' },
      { name: '3.0 Video', path: '/home/kling/v3-0-video', description: 'Single shot or multi-shot; image refs; duration 3–15s; sound. std/pro/4K mode.' },
      { name: '3.0 Omni Text to Video', path: '/home/kling/3-0-omni-text-to-video', description: 'Prompt up to 3072 chars; 3–15s; 720p/1080p/4K; native audio; smart or custom multi-shot; subject elements. Per-second pricing.' },
      { name: '3.0 Omni Image to Video', path: '/home/kling/3-0-omni-image-to-video', description: 'One first-frame image + prompt; 3–15s at up to 4K; auto aspect unless custom shots; audio; elements.' },
      { name: '3.0 Omni Reference to Video', path: '/home/kling/3-0-omni-reference-to-video', description: 'Up to 7 reference images + 3 character videos + prompt; with-video pricing when a video is used; up to 4K.' },
      { name: '3.0 Omni Video Transformation', path: '/home/kling/3-0-omni-transformation', description: 'Transform one uploaded source clip (3–15.5s) with a prompt; optional up to 4 reference images; billed by the actual video length (rounded up); 720p/1080p/4K.' },
      { name: '4.0 Flash Keyframe to Video', path: '/home/kling/4-0-flash-keyframe-to-video', description: 'Fast keyframe-to-video—prompt up to 8000 chars; optional @first_frame image; 3–20s; 720p/1080p; aspect 16:9/9:16/1:1/21:9 when no first frame. Per-second pricing by resolution.' },
      { name: '4.0 Flash Reference to Video', path: '/home/kling/4-0-flash-reference-to-video', description: 'Fast reference-to-video—prompt up to 8000 chars; up to 10 images, 5 videos and 7 named subjects (@name); 3–20s; 720p/1080p; no_video/with_video per-second pricing.' },
      { name: '4.0 Keyframe to Video', path: '/home/kling/4-0-keyframe-to-video', description: 'Flagship keyframe lane—prompt up to 8000 chars; first frame, up to 8 ordered @keyframe_N middle frames and a last frame; 3–30s; 720p/1080p/4K with SDR/HDR. Per-second pricing by resolution.' },
      { name: '4.0 Reference to Video', path: '/home/kling/4-0-reference-to-video', description: 'Flagship reference lane—up to 10 images, 5 videos, 7 subject elements (each with an optional bound voice) and 3 standalone voices, 15 assets total; 3–30s up to 4K HDR; no_video/with_video per-second pricing.' },
      { name: '4.0 Image', path: '/home/kling/4-0-image', description: 'Unified text-to-image / image-to-image / subject-referencing entry—prompt up to 20000 chars with @image_N and @subject anchors, ≤10 references or subjects, 2k/4k/8k, default or series mode (2–10 coherent images); billed as per-image rate × count.' }
    ],
    sections: [
      {
        title: 'Platform philosophy',
        content: `Motion and creativity: Kling brings Kuaishou's latest video models into a unified workflow. From text or image to video, motion control with reference assets, AI avatars driven by audio, to 3.0 multi-shot storytelling—each mode is tuned for quality, prompt adherence, and fluid motion.

Multi-mode first: Nine distinct modes cover text-to-video, image-to-video, motion control, talking-head avatars, and advanced 3.0 single/multi-shot. Choose the right mode for your project without leaving the platform.`
      },
      {
        title: 'Core capabilities',
        content: `v2.5 Turbo

Image-to-video Pro: Single image (optional tail frame), duration 5s or 10s, negative prompt and CFG scale. Prompt up to 2500 characters.

Text-to-video Pro: Aspect ratio 16:9, 9:16, 1:1; duration 5s or 10s; negative prompt and CFG scale for fine control.

2.6 series

Text to Video: Sound on/off, aspect ratio 1:1, 16:9, 9:16; duration 5s or 10s.

Image to Video: Single image input, sound, duration 5s or 10s.

Motion Control: Reference image plus reference video; character orientation from image or video; output 720p or 1080p.

AI Avatar

Standard and Pro: Upload avatar image and audio; generate talking-head video. Prompt up to 5000 characters. Pro tier for higher quality output.

3.0 Video

Single shot or multi-shot; image references; duration 3–15 seconds; optional sound; standard, pro, or 4K mode.

Kling V3 Turbo

Text to Video (kling-v3-turbo-text-to-video): prompt up to 2500 characters; duration 3–15s slider; aspect ratio 1:1/16:9/9:16; resolution 720p/1080p; billed per second.

Image to Video (kling-v3-turbo-image-to-video): one reference image (JPEG/PNG, ≤10MB) plus prompt; duration 3–15s; resolution 720p/1080p; output follows the input frame; billed per second.

Kling 3.0 Omni

Text to Video (kling-3.0-omni-text-to-video): prompt up to 3072 characters; duration 3–15s; aspect 16:9/9:16/1:1; resolution 720p/1080p/4K; optional native audio; smart (preferMultiShots) or custom (customizeMultiShots, 1–6 shots, each 1–12s, total ≤15s) multi-shot; reusable subject elements referenced as @name.

Image to Video (kling-3.0-omni-image-to-video): exactly one first-frame image (JPG/PNG, ≤50MB, min 300px) plus prompt; aspect is auto unless custom shots; otherwise same controls as Omni T2V.

Reference to Video (kling-3.0-omni-reference-to-video): up to 7 reference images and up to 3 character videos plus prompt; when a reference video is used pricing switches to the with-video scene and audio is disabled.

Video Transformation (kling-3.0-omni-transformation): video-to-video—exactly one source clip (MP4/MOV, 3–15.5s) plus prompt; optional up to 4 reference images. There is no duration selector: billing uses the actual uploaded video length rounded up, matched against resolution (720p/1080p/4k), with no scene dimension. Aspect is auto for video-only, or 16:9/9:16/1:1 when reference images are attached; audio stays off.

Kling 4.0 Flash

Keyframe to Video (kling-4.0-flash-keyframe-to-video): prompt up to 8000 characters; optional single first-frame image referenced as @first_frame; duration 3–20s (default 5); resolution 720p/1080p; aspect 16:9/9:16/1:1/21:9 applies only when no first frame is set (otherwise the output follows the image). Billed per second keyed on resolution—no scene dimension.

Reference to Video (kling-4.0-flash-reference-to-video): prompt up to 8000 characters using @image_N / @video_N / @name references; up to 10 reference images, up to 5 reference videos (with an optional keep-original-sound toggle) and up to 7 subject elements (≤3 video); duration 3–20s; resolution 720p/1080p; aspect auto/16:9/9:16/1:1/21:9. Billed per second keyed on resolution plus a scene dimension—with_video when a reference video is uploaded, otherwise no_video.

Kling 4.0

Keyframe to Video (kling-4.0-keyframe-to-video): prompt up to 8000 characters referencing @first_frame, @keyframe_1..N and @last_frame; optional first frame, up to 8 middle keyframes in chronological order and a last frame; duration 3–30s (default 5); resolution 720p/1080p/4k with dynamic range sdr/hdr (HDR only at 1080p/4k); aspect auto/16:9/9:16/1:1/21:9/4:3/3:4 applies only when no first frame is set. Billed per second keyed on resolution—no scene dimension.

Reference to Video (kling-4.0-reference-to-video): prompt up to 8000 characters using @image_N / @video_N / @name references; up to 10 images, 5 videos (keep-original-sound toggle; with_video billing scene), 7 subject elements (≤3 video, each can bind a voice) and 3 standalone voice references—15 assets in total; duration 3–30s; resolution 720p/1080p/4k with sdr/hdr; aspect defaults to auto with references, 16:9 without.

Image (kling-4-0-image): one unified entry for text-to-image, image-to-image and subject referencing—required prompt up to 20000 characters using @image_N references in upload order and @name for subjects created in-task; up to 10 reference images and up to 10 subject elements (10 media total); resolution 2k/4k/8k; mode default (1–9 images) or series (2–10 coherent images); aspect auto plus 16:9/9:16/1:1/4:3/3:2/2:3/3:4/21:9. Billing is the per-image rate keyed on the resolution tier, multiplied by the image count.`
      },
      {
        title: 'Use cases',
        content: `Social and short-form: Create text-to-video or image-to-video clips for TikTok, Reels, and Shorts with flexible aspect ratio and 5–10s duration.

Motion control: Use reference image and video to steer character pose and motion for consistent, controllable results.

AI avatars: Turn avatar image and voiceover into talking-head videos for explainers, dubbing, and personalized content.

Multi-shot storytelling: Use 3.0 Video with multiple image references and 3–15s duration for scenes and narrative clips.

Advertising and marketing: Animate product shots and concept art with v2.5 Turbo or 2.6; add motion control or avatars as needed.`
      },
      {
        title: 'Technical performance',
        content: `Prompt length: Up to 2500 characters (v2.5 Turbo); up to 3072 characters (3.0 Omni); up to 5000 characters (AI Avatar, others as per mode).

Input: Image(s) JPEG/PNG/WebP; video for motion control; audio for AI Avatar. Size and format limits follow each mode.

Duration: 5s or 10s (v2.5, 2.6); 3–15s (3.0 Video, V3 Turbo and 3.0 Omni).

Resolution: 720p or 1080p where applicable (e.g. motion control, 2.6); 3.0 Video offers std/pro/4K generation-mode tiers; 3.0 Omni outputs at 720p/1080p/4K; aspect ratios 1:1, 16:9, 9:16 (and 21:9 for some modes).

Output: Video via URL or download; optional sound where supported.`
      },
      {
        title: 'Workflow',
        content: `Choose mode: Pick the Kling mode that matches your goal—v2.5 Turbo I2V/T2V, Kling V3 Turbo text/image, 2.6 text/image/motion, AI Avatar Standard/Pro, 3.0 Video, 3.0 Omni text/image/reference, or 3.0 Omni Video Transformation (restyle an uploaded clip).

Upload assets: Provide image(s), and for motion control add reference video; for AI Avatar add audio.

Set parameters: Select duration, aspect ratio, resolution, and options (sound, negative prompt, CFG, etc.) as shown in the form.

Generate: Submit and wait for the result; preview in the result panel and download when ready.`
      },
      {
        title: 'Optimization tips',
        content: `Prompt crafting: Be specific about motion, style, and composition. For avatars, clear speech and consistent tone in the audio improve lip-sync and expression.

Mode choice: Use v2.5 Turbo for fast, high-quality text/image-to-video; 2.6 for sound and motion control; AI Avatar for talking-head; 3.0 for multi-shot and longer clips. For stills, 4.0 Image covers text-to-image, image-to-image and series batches in one tab.

Resolution and duration: Match duration to platform (e.g. 5–10s for shorts). Use 1080p when the mode supports it for final deliverables.`
      },
      {
        title: 'Try Kling on FuseAITools',
        content: `Kling on FuseAITools brings Kuaishou's latest video models to your workflow. From text or image to video, motion control, AI avatars, and 3.0 multi-shot—choose the right mode and create video in seconds.`
      }
    ]
  },
  seedance: {
    title: 'Seedance',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'Seedance on FuseAITools covers ByteDance video models from v1 Lite/Pro through 1.5 Pro, Seedance 2, Seedance 2 Mini, Seedance 2.5, and Seedance 2.6—eleven workflows for text, image, and multimodal generation. Pair with Seedream for 2K/3K stills and image edits. v1 offers 5/10s clips up to 1080p; 1.5 Pro adds 4–12s with optional audio; Seedance 2 supports first/last frame and reference media at 4–15s up to 4K; Seedance 2 Mini provides the same at 480p/720p for cost-effective generation; Seedance 2.5 extends duration to 4–30s up to 4K; Seedance 2.6 is the flagship—4K at 4–30s with up to 30 reference images, 10 videos and 10 audios, optional prompt, omni reference/edit/extend tasks, and MP4/MOV export. Credits are shown before each run. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'Seedance v1 Lite Text to Video', path: '/home/seedance/v1-lite-text-to-video', description: 'Prompt-only clips—16:9 through 9:21, 480p/720p/1080p, 5s or 10s. Camera fixed, seed, and safety checker.' },
      { name: 'Seedance v1 Lite Image to Video', path: '/home/seedance/v1-lite-image-to-video', description: 'Animate one image with optional end frame—5/10s at up to 1080p with camera and seed controls.' },
      { name: 'Seedance v1 Pro Text to Video', path: '/home/seedance/v1-pro-text-to-video', description: '21:9 ultra-wide plus standard ratios—enhanced Pro quality at 480p–1080p, 5s/10s.' },
      { name: 'Seedance v1 Pro Image to Video', path: '/home/seedance/v1-pro-image-to-video', description: 'Pro image animation with camera fixed, seed, and safety checker—5/10s at 480p–1080p.' },
      { name: 'Seedance v1 Pro Fast Image to Video', path: '/home/seedance/v1-pro-fast-image-to-video', description: 'Speed-optimized I2V—720p/1080p only, 5s/10s, streamlined form without extra toggles.' },
      { name: 'Seedance 1.5 Pro', path: '/home/seedance/v1-5-pro', description: 'Unified T2V/I2V—0–2 reference images, 4/8/12s, optional audio and fixed lens at 480p–1080p.' },
      { name: 'Seedance 2 Fast', path: '/home/seedance/v2-fast', description: 'Multimodal generation—first/last frame, up to 3 reference videos, 4–15s at 480p/720p, prompts up to 20k chars.' },
      { name: 'Seedance 2', path: '/home/seedance/v2', description: 'Full multimodal control—up to 5 reference videos plus image/audio refs, 4–15s at 480p/720p/1080p/4K.' },
      { name: 'Seedance 2 Mini', path: '/home/seedance/v2-mini', description: 'Lightweight multimodal—first/last frame, up to 3 reference videos, 4–15s at 480p/720p only. Cost-effective for fast iteration.' },
      { name: 'Seedance 2.5', path: '/home/seedance/v2-5', description: 'Extended-duration multimodal—first/last frame, up to 3 reference videos, 4–30s at 480p/720p/1080p/4K. Ideal for longer storytelling.' },
      { name: 'Seedance 2.6', path: '/home/seedance/v2-6', description: 'Flagship omni multimodal—≤30 images, ≤10 videos, ≤10 audios, optional prompt, reference/edit/extend tasks, 4–30s at 720p/1080p/4K, MP4/MOV out.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `v1 Lite Text to Video (seedance-v1-lite-text-to-video): Prompt max 10,000 chars. Duration 5s/10s. Resolution 480p/720p/1080p. Aspect ratio 16:9, 4:3, 1:1, 3:4, 9:16, 9:21. Camera fixed, seed, safety checker.

v1 Lite Image to Video (seedance-v1-lite-image-to-video): One image URL + prompt. Optional end image. Duration 5s/10s. Resolution 480p–1080p. Camera fixed, seed.

v1 Pro Text to Video (seedance-v1-pro-text-to-video): Same as Lite T2V plus 21:9. Duration 5s/10s. Camera fixed, seed, safety checker.

v1 Pro Image to Video (seedance-v1-pro-image-to-video): One image + prompt. Duration 5s/10s. Resolution 480p–1080p. Camera fixed, seed, safety checker.

v1 Pro Fast Image to Video (seedance-v1-pro-fast-image-to-video): One image + prompt. Duration 5s/10s. Resolution 720p/1080p only (no 480p). No camera/seed/safety toggles.

Seedance 1.5 Pro (seedance-1.5-pro): Prompt 3–2500 chars. Optional 0–2 input image URLs. Duration 4s/8s/12s. Resolution 480p–1080p. Aspect ratio 1:1 through 21:9. Fixed lens, generate audio (with_sound/without_sound pricing).

Seedance 2 Fast (seedance-2-fast): Prompt 3–20,000 chars. First/last frame; ≤9 images total; ≤3 reference videos; ≤3 reference audios. Duration 4–15s. Resolution 480p/720p. Aspect ratio adaptive option. Web search flag required. Per-second credits.

Seedance 2 (seedance-2): Same as 2 Fast with up to 5 reference videos. Resolution 480p/720p/1080p/4K. Per-second credits when reference videos are uploaded.

Seedance 2 Mini (seedance-2-mini): Same multimodal inputs as Seedance 2—prompt 3–20,000 chars, first/last frame, ≤9 images, ≤3 reference videos, ≤3 reference audios. Duration 4–15s. Resolution 480p/720p only (no 1080p/4K). Web search flag required. Per-second credits.

Seedance 2.5 (seedance-2-5): Same multimodal inputs as Seedance 2 Mini—prompt 3–20,000 chars, first/last frame, ≤9 images, ≤3 reference videos, ≤3 reference audios. Duration 4–30s. Resolution 480p/720p/1080p/4K. Web search flag required. Per-second credits.

Seedance 2.6 (seedance-2-6): Flagship omni tier—prompt optional (≤20,480 chars) when media is attached; first/last frame XOR reference media with ≤30 images, ≤10 videos, ≤10 audios (each 2–30s, ≤30s combined). Omni reference task auto/reference/edit/extend; optional last-frame JPEG return; MP4 or MOV output. Duration 4–30s. Resolution 720p/1080p/4K (no 480p). Per-second credits.`
      },
      {
        title: 'Workflow',
        content: `Pick a tier: Lite for fast drafts and vertical 9:21 tests; Pro for 21:9 cinematic and production I2V; Pro Fast when you only need 720p/1080p I2V quickly.

1.5 Pro: one page for text-only or 0–2 reference images—set 4/8/12s, toggle audio and fixed lens as needed.

Seedance 2 / 2 Fast: upload first/last frames and optional reference media → set 4–15s duration, 480p/720p/1080p/4K, aspect ratio (adaptive optional) → enable web search → generate.

Seedance 2 Mini: same workflow as Seedance 2 but at 480p/720p only—ideal for quick drafts and cost-effective batch generation.

Seedance 2.5: same multimodal workflow at 480p/720p/1080p/4K with 4–30s duration—ideal for longer storytelling and ads.

Seedance 2.6: attach first/last frames or a reference board of up to 30 images / 10 videos / 10 audios (the two paths are mutually exclusive), pick the omni task type (auto/reference/edit/extend), set 4–30s at 720p/1080p/4K, and choose MP4 or MOV—optionally receive the last frame to chain the next shot.

All workflows run in the browser on FuseAITools with credit-based pricing—no local GPU required.`
      },
      {
        title: 'Try Seedance on FuseAITools',
        content: `Seedance on FuseAITools spans eleven workflows—from v1 Lite/Pro text and image modes through 1.5 Pro with optional audio, Seedance 2 multimodal generation at up to 4K, Seedance 2 Mini for lightweight 480p/720p output, Seedance 2.5 for extended 4–30s duration at up to 4K, to Seedance 2.6 for flagship omni control with 30/10/10 references, edit/extend tasks and MP4/MOV export. Open any workflow above, review credits on the Generate button, and start creating. New users receive 10 free credits on sign-up.`
      }
    ]
  },
  imagen4: {
    title: 'Imagen4',
    category: 'Image',
    showCategory: false,
    introFullWidth: true,
    intro: 'Imagen 4 on FuseAITools is Google\'s text-to-image suite—Generate for balanced quality, Fast for speed-first single-image drafts, and Ultra for flagship fidelity. All tiers support prompts up to 5000 characters, optional negative prompts, five aspect ratios, and seed controls. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'Imagen 4 Generate', path: '/home/imagen4/imagen4-generate', description: 'Balanced text-to-image—one image per run, string seed (≤500 chars), five aspect ratios (default 1:1).' },
      { name: 'Imagen 4 Fast', path: '/home/imagen4/imagen4-fast', description: 'Speed tier—one fast image per request, integer seed, five aspect ratios (default 16:9).' },
      { name: 'Imagen 4 Ultra', path: '/home/imagen4/imagen4-ultra', description: 'Flagship fidelity—one high-quality image per run, string seed, five aspect ratios (default 1:1).' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Generate (imagen4-generate): Required prompt (max 5000 chars). Optional negative prompt (max 5000 chars), aspect ratio 1:1 / 16:9 / 9:16 / 3:4 / 4:3 (default 1:1), seed string (≤500 chars). One image per request.

Fast (imagen4-fast): Same prompt and negative-prompt limits. One speed-first image per request; integer seed; five aspect ratios (default 16:9).

Ultra (imagen4-ultra): Same prompt and ratio options as Generate with flagship quality priority; one image per request; seed string (≤500 chars); default aspect 1:1.

All tiers are text-to-image only—no image upload. Credits shown on Generate before submission.`
      },
      {
        title: 'Workflow',
        content: `Everyday stills: write a detailed prompt → pick Generate → set aspect ratio and optional negative prompt → generate → download.

Rapid drafts: use Fast for speed-first single-image iteration → re-run variations from one prompt → lock direction with integer seed.

Final delivery: switch to Ultra for hero assets → optional seed string for reproducible composition → pair stills with Veo 3.1 video (first/last frames) when you need motion.

All workflows run in the browser—no local GPU required.`
      },
      {
        title: 'Try Imagen 4 on FuseAITools',
        content: `Imagen 4 on FuseAITools gives you three Google tiers in one tabbed workflow—Generate, Fast, and Ultra—without rewriting prompts. Credits appear before each run; new users get 10 free credits on sign-up. Start from any tier and switch tabs as your project moves from draft to final.`
      }
    ]
  },
  omnihuman: {
    title: 'Omnihuman',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'Omnihuman on FuseAITools is ByteDance\'s audio-driven digital-human video family. 1.5 Portrait Animation turns a single portrait and an audio track into a lip-synced talking head (audio under 60s, 720p/1080p, optional masks and seed); 2.0 Audio to Video animates one source image from audio clips of 4–300s. Both bill per second of audio duration—credits shown on Generate before submission. New users receive 10 free credits on sign-up.',
    features: [
      { name: '1.5 Portrait Animation', path: '/home/omnihuman/1-5', description: 'Audio-driven portrait animation—one image URL, one audio URL, duration 1–59s, optional up to 5 mask URLs, prompt ≤300, 720p/1080p, fast mode and seed. Per-second billing.' },
      { name: '2.0 Audio to Video', path: '/home/omnihuman/2-0', description: 'Audio-driven video—one source image, one audio URL, duration 4–300s, optional prompt ≤300, watermark toggle. Per-second billing.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `1.5 Portrait Animation (omnihuman-1-5): Required **one portrait image URL** + **one audio URL** + **duration (1–59s, audio must be under 60s)**. Optional **up to 5 mask image URLs**, **prompt (≤300 chars)**, **output resolution 720 or 1080 (default 1080)**, **fast mode** and **seed**. Billed per second of audio duration.

2.0 Audio to Video (omnihuman-2-0): Required **one source image** + **one audio URL** + **duration (4–300s)**. Optional **prompt (≤300 chars)** and **watermark toggle (default on)**. Billed per second of audio duration.`
      },
      {
        title: 'Workflow',
        content: `Upload a clean front-facing portrait (1.5) or source image (2.0), then add the voice audio you want lip-synced. The duration is read from the audio and drives pricing. For 1.5, optionally add region masks, choose 720p/1080p, enable fast mode for drafts, or lock a seed for reproducibility. Preview and download when the render completes.`
      },
      {
        title: 'Try Omnihuman on FuseAITools',
        content: `Open 1.5 or 2.0 from the tabs, drop in an image and an audio track, and credits per second appear on the Generate button before you submit. No local GPU required. See pricing for member discounts and credit top-ups.`
      }
    ]
  },
  'gemini-omni': {
    title: 'GeminiOmni',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'GeminiOmni on FuseAITools is Google\'s Gemini Omni Flash 1.2 video family. One unified entry covers text, up to 6 reference images, character IDs, first/last frame and video edit; a companion Extend continues a finished clip by 3–10s. Everything bills per second of duration multiplied by the output resolution (360p/720p/1080p/4k). New users receive 10 free credits on sign-up.',
    features: [
      { name: '1.2 Video', path: '/home/gemini-omni/1-2', description: 'Unified entry—text, reference images (≤6), character IDs (≤2), first/last frame, or video edit (≤1). Duration 3–15s (first-last frame 3–10s), resolution 360p/720p/1080p/4k, aspect 16:9/9:16/auto, optional seed. Per-second × resolution billing.' },
      { name: '1.2 Extend', path: '/home/gemini-omni/extend', description: 'Continue a completed 1.2 (or prior extend) task by a new 3–10s segment. Resolution inherits the source video (360p/720p only), optional ≤3 reference images for consistency. Per-second × source-resolution billing.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `1.2 Video (gemini-omni-flash-1-2): **prompt required (≤20000 chars)** plus one mutually exclusive input mode—**text only**, **up to 6 reference image URLs**, **up to 2 character IDs**, **first frame (+ optional last frame)**, or **one input video for editing**. **Duration 3–15s** (3–10s for first-last frame; video edit follows the source), **resolution 360p/720p/1080p/4k (default 720p)** drives pricing, **aspect ratio 16:9/9:16/auto**, optional **seed (10000–99999)**.

1.2 Extend (gemini-omni-flash-1-2-extend): Required **source task ID** (a completed 360p/720p clip ≤15s) + **prompt (≤20000 chars)** + **new-segment duration (3–10s)**. Optional **up to 3 reference images**. Resolution inherits the source video; billed per second × source resolution.`
      },
      {
        title: 'Workflow',
        content: `Pick an input mode on the 1.2 Video tab—write a prompt, upload reference frames, lock a character, or drop a clip to edit—and choose resolution and duration; the per-second × resolution cost appears on the Generate button. When a clip turns out well, switch to 1.2 Extend, select it from the task list, and continue the story for another 3–10 seconds at the same source resolution.`
      },
      {
        title: 'Try GeminiOmni on FuseAITools',
        content: `Open 1.2 Video or 1.2 Extend from the tabs, describe your shot, and credits update live with duration and resolution before you submit. No local GPU required. See pricing for member discounts and credit top-ups.`
      }
    ]
  },
  'vidu': {
    title: 'Vidu',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'Vidu on FuseAITools is the Vidu Q4 video family. Image-to-Video animates a single first-frame image and inherits its aspect ratio, while Reference-to-Video composes a story from up to 15 reference images plus up to 3 voice clips. Both render with synchronized audio and bill per second of duration multiplied by the output resolution (540p/720p/1080p/2k/4k). New users receive 10 free credits on sign-up.',
    features: [
      { name: 'Q4 Image to Video', path: '/home/vidu/q4-image-to-video', description: 'Animate one first-frame image (JPG/PNG/WEBP ≤50MB) with an optional motion prompt (≤20000 chars). Duration 3–16s (default 5), resolution 540p/720p/1080p/2k/4k, optional synced audio. Output inherits the image aspect ratio. Per-second × resolution billing.' },
      { name: 'Q4 Reference to Video', path: '/home/vidu/q4-reference-to-video', description: 'Build a clip from 1–15 reference images plus up to 3 MP3 voice clips (3–12s each), steered by a required prompt that can cite inputs by order. Duration 3–16s, resolution 540p–4k, aspect 16:9/9:16/1:1/4:3/3:4, optional synced audio. Per-second × resolution billing.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `Q4 Image to Video (vidu-q4-image-to-video): a required **first-frame image URL** (http/https, JPG/JPEG/PNG/WEBP ≤50MB) that also sets the output aspect ratio, an optional **motion & scene prompt (≤20000 chars)**, **duration 3–16s (default 5)**, **resolution 540p/720p/1080p/2k/4k (default 720p)** driving pricing, and an **audio toggle (default on)** for synced dialogue and effects.

Q4 Reference to Video (vidu-q4-reference-to-video): a required **prompt (≤20000 chars)** that can reference inputs by order ("the man in reference image 2 …"), **1–15 reference image URLs**, optional **up to 3 MP3 audio clips (3–12s, ≤50MB each)**, **duration 3–16s (default 5)**, **resolution 540p–4k**, **aspect ratio 16:9/9:16/1:1/4:3/3:4**, and the **audio toggle**. Billed per second × resolution.`
      },
      {
        title: 'Workflow',
        content: `For a single still, open Q4 Image to Video, drop the first frame, optionally describe the motion, then set resolution and duration—the per-second × resolution cost shows on the Generate button. For multi-subject scenes, open Q4 Reference to Video, upload your reference images and voice clips, and write a prompt that points to each input by its order to keep characters and voices consistent.`
      },
      {
        title: 'Try Vidu on FuseAITools',
        content: `Open Q4 Image to Video or Q4 Reference to Video from the tabs, feed in your frame or references, and credits update live with duration and resolution before you submit. No local GPU required. See pricing for member discounts and credit top-ups.`
      }
    ]
  },
  'pixverse': {
    title: 'PixVerse',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'PixVerse on FuseAITools is the PixVerse V6 video family—seven tools spanning text-to-video, image-to-video, first/last-frame transition, extend, multi-reference fusion, and V6 Max text/image variants. Output runs 360p–1080p at 1–15 seconds with optional synchronized audio, billed per second by quality and audio. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'V6 Text to Video', path: '/home/pixverse/v6-text-to-video', description: 'Prompt (3–5000) + 8 aspect ratios + quality 360p–1080p + duration 1–15s + optional synced audio + multi-clip + seed. Per-second × quality × audio billing.' },
      { name: 'V6 Image to Video', path: '/home/pixverse/v6-image-to-video', description: 'Animate 1–2 images (first frame; more with an optional effect template), prompt (3–5000), quality, duration 1–15s, audio, multi-clip, seed.' },
      { name: 'V6 Transition', path: '/home/pixverse/v6-transition', description: 'Keyframe a move between a required first and last frame image, prompt, quality, duration 1–15s, audio, seed.' },
      { name: 'V6 Extend', path: '/home/pixverse/v6-extend', description: 'Continue a successful PixVerse V6 task via its task ID + prompt + quality + duration 1–15s + audio + required seed.' },
      { name: 'V6 Reference to Video', path: '/home/pixverse/v6-reference-to-video', description: 'Fuse 1–7 named reference images (subject/background, cited as @ref_name in the prompt) with aspect ratio, quality, duration, audio, seed.' },
      { name: 'V6 Max Text to Video', path: '/home/pixverse/v6-max-text-to-video', description: 'Max-tier text-to-video: prompt (1–5000), 8 aspect ratios, quality 360p–1080p, duration 1–15s, optional audio, seed.' },
      { name: 'V6 Max Image to Video', path: '/home/pixverse/v6-max-image-to-video', description: 'Max-tier image-to-video from exactly 1 first frame (output follows its aspect ratio), prompt (1–5000), quality, duration, audio, seed.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `PixVerse V6 (pixverse-v6-*): **Text to Video** (prompt 3–5000, aspectRatio 16:9/4:3/1:1/3:4/9:16/2:3/3:2/21:9, quality 360p/540p/720p/1080p, duration 1–15s, synced-audio toggle, multi-clip toggle, seed 0–2147483647). **Image to Video** animates 1–2 images with an optional effect **templateId** (when set, the vendor fixes duration but it is still required for pricing). **Transition** needs a first and last frame image. **Extend** continues a completed V6 task by **taskId** with a **required seed**. **Reference to Video** fuses 1–7 references (\`{ imageUrl, type subject/background, refName }\`, cited via **@ref_name**).

PixVerse V6 Max (pixverse-v6-max-*): a higher tier with **Text to Video** (prompt 1–5000 + aspectRatio) and **Image to Video** (exactly **1** first frame; no aspectRatio—output follows the image). Quality 360p–1080p, duration 1–15s, synced-audio toggle and optional seed.`
      },
      {
        title: 'Workflow',
        content: `Pick a tab from the seven PixVerse workflows, enter your prompt (and any first/last frames, references or source task ID), then set quality, duration and the audio toggle—the per-second × quality × audio estimate shows on the Generate button. Turn on synchronized audio for dialogue and effects, use the multi-clip switch for longer compositions, and add a seed to reproduce a take.`
      },
      {
        title: 'Try PixVerse on FuseAITools',
        content: `Open any of the seven PixVerse tabs, describe your shot, and credits update live with duration, quality and audio before you submit. No local GPU required. See pricing for member discounts and credit top-ups.`
      }
    ]
  },
  'happywan': {
    title: 'HappyWan',
    category: 'Video',
    showCategory: false,
    introFullWidth: true,
    intro: 'HappyWan on FuseAITools is a unified-entry video family. One form covers text-to-video, first/last-frame generation, and full reference workflows with up to 50 images, 10 videos and 10 audio clips—switched between auto, reference, edit and extend task types without changing entry. HappyWan Prime raises the ceiling with 4K output, HDR dynamic range, UHD/DCI ratios and a dedicated input-video price scene. Both lanes render 2–45 seconds with synchronized audio and bill per second of duration multiplied by the output resolution. New users receive 10 free credits on sign-up.',
    features: [
      { name: 'HappyWan Video', path: '/home/happywan/video', description: 'Unified entry: text, first/last frame, or up to 50 reference images + 10 videos + 10 audio with auto/reference/edit/extend task types. Duration 2–45s (slider), resolution 480p/720p/1080p, synced audio by default. Per-second × resolution billing.' },
      { name: 'HappyWan Prime Video', path: '/home/happywan/video-prime', description: 'The premium lane: identical input contract plus 4K resolution, SDR/HDR dynamic range (HDR at 4K, priced as the 4k_hdr tier) and UHD/DCI ratios. Attaching reference videos quotes the input_video scene, otherwise output_video.' }
    ],
    sections: [
      {
        title: 'Core capabilities',
        content: `HappyWan Video (happywan-video): one request shape for five jobs—**prompt-only generation (≤20000 chars)**, a **first/last-frame lane** where the last frame can be sent alone or paired with the first, and a **reference lane** accepting up to **50 images, 10 videos and 10 audio clips** cited in the prompt as Image1 / Video1 / Audio1. A **referenceTaskType** selector (auto / reference / edit / extend) redirects the same materials between composition, editing and continuation—edit and extend require at least one reference video and only support adaptive framing. Frame and reference inputs are mutually exclusive. Output runs **2–45s** at **480p/720p/1080p**, with aspect ratios adaptive/21:9/16:9/4:3/1:1/3:4/9:16, an **audio toggle that never moves the price**, mp4/mov output, optional last-frame return and an NSFW checker.

HappyWan Prime Video (happywan-video-prime): the same contract upgraded on the output side—**4K resolution** plus **dynamicRange sdr/hdr** (HDR unlocked at 4K and billed as its own 4k_hdr tier) and **UHD/DCI** cinematic ratios. Pricing gains a scene dimension: a non-empty reference-video set quotes the **input_video** rate, otherwise the **output_video** rate applies. Reference-video duration is billed by the backend on both lanes.`
      },
      {
        title: 'Workflow',
        content: `Open HappyWan Video or HappyWan Prime, pick the input mode—text for prompt-only shots, first/last frame to bracket a move, reference for material-driven generation, editing or extension. Drop your images, videos or audio in reference mode, choose the task type, then slide the duration anywhere from 2 to 45 seconds and pick a resolution (Prime goes to 4K HDR). The per-second estimate on the Generate button already follows the prime input-video scene and the 4k_hdr tier.`
      },
      {
        title: 'Try HappyWan on FuseAITools',
        content: `Switch between the Video and Prime tabs on one page and credits update live with duration, resolution, dynamic range and reference footage before you submit. No local GPU required. See pricing for member discounts and credit top-ups.`
      }
    ]
  }
}

/** 根据父路径取 key，例如 /home/runway -> runway */
export function getToolOverviewKey(path) {
  const match = path.match(/^\/home\/([^/]+)\/?$/)
  return match ? match[1] : null
}
