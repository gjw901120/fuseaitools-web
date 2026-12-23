/**
 * Seed Audio 1.5 SEO 内容数据（文生音频 / 视频配音 / 视频翻配 / 音频分轨）
 * 渲染器：components/tools/ToolSeoContent.vue（薄壳：SeedAudioSeoContent.vue）
 * 同一薄壳挂载在 4 个路由页上，intro/definition/faq 按 path 取值。
 */
export default {
  component: 'SeedAudioSeoContent',
  rootId: 'seed-audio-section',
  rootClass: 'seed-audio-seo',
  meta: {
    name: 'Seed Audio 1.5 on FuseAITools',
    category: 'MultimediaApplication',
    description: 'Seed Audio 1.5 on FuseAITools—four ByteDance audio workflows in one entry: text-to-audio with voice references, video-to-audio scoring, video dubbing in 30 languages, and audio separation into stems. Billed per second of audio.'
  },
  badge: '🎙️ Seed Audio 1.5 · Four Workflows · Per-Second Billing',
  introByPath: {
    '/home/seed-audio/text-to-audio': {
      title: '🎙️ Seed Audio 1.5 Text to Audio',
      lead: 'Turn a script into finished audio: write up to <strong>10000 characters</strong> with the spoken lines <strong>in quotes</strong>, attach up to <strong>6 reference voice clips</strong> to clone timbre—or swap them for a single <strong>scene image</strong> that steers mood and acoustics. Output as <strong>MP3 or WAV</strong>, billed as a <strong>per-second rate × duration</strong> (1–3600s).'
    },
    '/home/seed-audio/video-to-audio': {
      title: '🎬 Seed Audio 1.5 Video to Audio',
      lead: 'Drop in an MP4/MOV clip (<strong>4–360s, ≤200MB</strong>) and describe the voices, narration and sound design you want—Seed Audio 1.5 lays a <strong>full audio track against the picture</strong>, optionally using up to <strong>6 reference voices</strong> for the cast. The uploaded clip\'s length becomes your billed seconds.'
    },
    '/home/seed-audio/video-dubbing': {
      title: '🌍 Seed Audio 1.5 Video Dubbing',
      lead: 'Translate and re-voice an existing video in one step: upload a clip whose source speech is <strong>Chinese or English</strong> (auto-detected), pick one of <strong>30 target languages</strong>, and Seed Audio 1.5 delivers a dubbed track that <strong>keeps the original timing and delivery</strong>. Billed per second of the source video (4–360s).'
    },
    '/home/seed-audio/audio-separation': {
      title: '✂️ Seed Audio 1.5 Audio Separation',
      lead: 'Split any MP3/WAV track (<strong>2–360s, ≤90MB</strong>) into clean stems. With no prompt it separates <strong>dialogue/vocals, sound effects and music</strong>; describe your own split in the prompt (≤10000 chars) for task-specific stems. Output as MP3 or WAV, billed per second of the input audio.'
    }
  },
  definitionByPath: {
    '/home/seed-audio/text-to-audio': {
      title: 'What is Seed Audio 1.5 Text to Audio?',
      body: '<strong>Seed Audio 1.5 Text to Audio</strong> on FuseAITools (<code>seed-audio-1-5-text-to-audio</code>) generates speech and sound scenes from one prompt: a required <strong>script ≤10000 characters</strong> with the lines to be spoken in quotes, optional <strong>referenceAudioUrls</strong> (≤6 voice clips) <em>or</em> a single <strong>referenceImageUrl</strong> scene picture—the two are mutually exclusive—plus <strong>mp3/wav</strong> output. The billing dimensions are a <strong>per-second rate × duration</strong> (1–3600s, your expected audio length).'
    },
    '/home/seed-audio/video-to-audio': {
      title: 'What is Seed Audio 1.5 Video to Audio?',
      body: '<strong>Seed Audio 1.5 Video to Audio</strong> (<code>seed-audio-1-5-video-to-audio</code>) scores an uploaded video: a required <strong>prompt ≤10000 characters</strong> plus a required <strong>videoUrl</strong> (MP4/MOV, 4–360s, ≤200MB), with optional <strong>≤6 reference voices</strong>. It produces voiceover, dialogue and background sound matched to the picture, billed per second (the clip\'s length).'
    },
    '/home/seed-audio/video-dubbing': {
      title: 'What is Seed Audio 1.5 Video Dubbing?',
      body: '<strong>Seed Audio 1.5 Video Dubbing</strong> (<code>seed-audio-1-5-video-dubbing</code>) translates a video\'s speech into a new language and re-records it in matched voices. Inputs: a required <strong>videoUrl</strong> (4–360s; source speech in Chinese or English, auto-detected) and a required <strong>targetLanguage</strong> from 30 supported codes (en, ja, ko, es-ES, pt-BR, ar, hi…). Output is <strong>mp3 or wav</strong>, billed per second of the source video.'
    },
    '/home/seed-audio/audio-separation': {
      title: 'What is Seed Audio 1.5 Audio Separation?',
      body: '<strong>Seed Audio 1.5 Audio Separation</strong> (<code>seed-audio-1-5-audio-separation</code>) is ByteDance\'s stem splitter: upload an <strong>MP3/WAV file (2–360s, ≤90MB)</strong> and get separate tracks—by default <strong>dialogue/vocals, effects and music</strong>. An optional prompt (≤10000 chars) describes custom splits. Billed per second of the input audio.'
    }
  },
  faqByPath: {
    '/home/seed-audio/text-to-audio': [
      {
        question: 'How do I make Seed Audio speak exact words?',
        answer: 'Put the lines to be spoken <strong>in quotes</strong> inside the prompt and describe everything else—speaker, emotion, pacing, ambience—outside the quotes. The whole script can run to 10000 characters.'
      },
      {
        question: 'Can I keep a specific voice with text-to-audio?',
        answer: 'Yes—upload up to <strong>6 reference audio clips</strong> and the generation follows their timbre. Reference voices cannot be combined with the scene image; pick one kind of reference.'
      },
      {
        question: 'How is text-to-audio billed?',
        answer: 'A <strong>per-second rate × the duration you pass</strong> (1–3600s). Set duration to your expected clip length; the estimate shows on the Generate button before you pay.'
      }
    ],
    '/home/seed-audio/video-to-audio': [
      {
        question: 'What videos can Seed Audio score?',
        answer: 'MP4 or MOV clips between <strong>4 and 360 seconds</strong> and up to <strong>200MB</strong>. The billed duration defaults to the uploaded clip\'s length.'
      },
      {
        question: 'Does the generated audio replace the original track?',
        answer: 'Seed Audio generates a new audio track (voiceover, dialogue, music and effects) driven by your prompt and the picture—use it as the finished bed or mix it downstream.'
      },
      {
        question: 'Can the characters keep specific voices?',
        answer: 'Yes—attach up to <strong>6 reference voice clips</strong> so the dubbing cast follows those timbres.'
      }
    ],
    '/home/seed-audio/video-dubbing': [
      {
        question: 'Which source languages does dubbing accept?',
        answer: 'The video\'s original speech must be <strong>Chinese or English</strong>; the model detects which one automatically.'
      },
      {
        question: 'Which target languages are supported?',
        answer: 'Thirty: zh, en, ja, ko, de, fr, it, ru, nl, pl, tr, sv, cs, hu, el, ro, hi, th, id, vi, ms, fil, fi, da, no, ar, es-ES, es-MX, pt-PT and pt-BR.'
      },
      {
        question: 'Does the dub keep the original timing?',
        answer: 'Yes—the translated performance is re-voiced to match the source delivery and on-screen timing, so lip-feel and pacing stay aligned.'
      }
    ],
    '/home/seed-audio/audio-separation': [
      {
        question: 'What stems do I get without a prompt?',
        answer: 'The track splits into three default layers: <strong>dialogue/vocals</strong>, <strong>sound effects</strong> and <strong>music</strong>.'
      },
      {
        question: 'Can I ask for a custom split?',
        answer: 'Yes—describe it in the optional prompt (≤10000 chars), e.g. keep the anchor voice and separate crowd ambience from the music bed.'
      },
      {
        question: 'What audio formats and limits apply?',
        answer: 'Input is <strong>MP3 or WAV, 2–360 seconds, ≤90MB</strong>; output format is your choice of mp3 or wav, and billing follows the input track\'s seconds.'
      }
    ]
  },
  commonFaq: [
    {
      question: 'Do I need a local GPU for Seed Audio 1.5?',
      answer: 'No—Seed Audio 1.5 runs in the cloud on FuseAITools; credits are charged per successful generation, billed per second of audio.'
    },
    {
      question: 'How does Seed Audio compare to ElevenLabs on FuseAITools?',
      answer: 'Seed Audio 1.5 works scene-first—scripted multi-role audio, video scoring, dubbing and stem separation, all per second. For a curated voice library, low-latency TTS and word-level transcription, see <a href="/home/elevenlabs/multilingual-v2" class="seo-inline-link">ElevenLabs Multilingual v2</a>.'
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
      title: '🎙️ Seed Audio 1.5 on FuseAITools',
      html: '<strong>Seed Audio 1.5</strong> on <a href="/" class="seo-inline-link">FuseAITools</a> is ByteDance\'s audio generation family in one entry: <strong>Text to Audio</strong> turns a quoted script (≤10000 chars) into performed sound with up to 6 voice clones or a scene image; <strong>Video to Audio</strong> scores an uploaded clip; <strong>Video Dubbing</strong> translates a Chinese or English video into <strong>30 languages</strong> while keeping the original timing; and <strong>Audio Separation</strong> splits any track into dialogue, effects and music—or custom stems you describe. Every workflow bills a simple <strong>per-second rate × duration</strong>, shown on the button before you submit. New users receive <strong>10 free credits</strong> on sign-up.'
    },
    {
      type: 'features',
      id: 'features-heading',
      title: '✨ Seed Audio 1.5 Core Features',
      items: [
        {
          icon: '📜',
          title: 'Quoted-Script Audio',
          description: 'One ≤10000-character prompt carries both the <strong>exact lines in quotes</strong> and the scene direction around them.'
        },
        {
          icon: '🧬',
          title: 'Voice References',
          description: 'Attach up to <strong>6 clips</strong> so generated characters keep those timbres (text and video workflows).'
        },
        {
          icon: '🖼️',
          title: 'Scene Image Steering',
          description: 'Text-to-audio alone accepts a <strong>reference image</strong> for mood and acoustics—mutually exclusive with voice clips.'
        },
        {
          icon: '🌍',
          title: '30-Language Dubbing',
          description: 'Re-voice a Chinese or English video into any of <strong>30 target languages</strong> with original pacing preserved.'
        },
        {
          icon: '✂️',
          title: 'Stem Separation',
          description: 'Split any 2–360s track into <strong>dialogue, effects and music</strong>—or describe custom stems in the prompt.'
        },
        {
          icon: '💸',
          title: 'Per-Second Billing',
          description: 'Total = <strong>per-second rate × billed seconds</strong>; uploads auto-fill duration from the media\'s real length.'
        }
      ]
    },
    {
      type: 'badges',
      id: 'scenarios-heading',
      title: '🎯 Built for These Scenarios',
      items: [
        'Audiobook and podcast narration from scripts',
        'Faceless-video voiceover and sound design',
        'Multi-language short-video distribution',
        'Stem extraction for remixing and cleanup',
        'Ad reads with referenced brand voices'
      ]
    },
    {
      type: 'table',
      id: 'tech-heading',
      title: '⚙️ Seed Audio 1.5 Technical Specs',
      ariaLabel: 'Seed Audio 1.5 parameters per workflow',
      headers: ['Parameter', 'Values', 'Billing?'],
      rows: [
        ['<strong>prompt</strong>', 'Required for text/video-to-audio (≤10000); optional for separation; none for dubbing', 'No'],
        ['<strong>referenceAudioUrls</strong>', '0–6 voice clips; text mode: exclusive with the scene image', 'No'],
        ['<strong>referenceImageUrl</strong>', '0–1 scene picture (text-to-audio only)', 'No'],
        ['<strong>videoUrl</strong>', 'MP4/MOV, 4–360s, ≤200MB (video modes)', '<strong>Yes — its length is billed</strong>'],
        ['<strong>audioUrl</strong>', 'MP3/WAV, 2–360s, ≤90MB (separation)', '<strong>Yes — its length is billed</strong>'],
        ['<strong>targetLanguage</strong>', '30 codes, dubbing only (source must be zh/en)', 'No'],
        ['<strong>outputFormat</strong>', 'mp3 / wav (default mp3)', 'No'],
        ['<strong>duration</strong>', '1–3600s text; 4–360s video modes; 2–360s separation', '<strong>Yes — per-second × duration</strong>']
      ],
      lead: 'Parameters match the FuseAITools Seed Audio form and the <code>seed-audio-1-5-*</code> API.',
      note: 'For video and dubbing the duration you pass equals the uploaded media\'s seconds—the form reads it automatically and blocks out-of-range clips.'
    },
    {
      type: 'table',
      id: 'compare-heading',
      title: '📊 Seed Audio 1.5 vs ElevenLabs Audio',
      ariaLabel: 'Seed Audio compared with ElevenLabs',
      headers: ['Dimension', 'Seed Audio 1.5', 'ElevenLabs'],
      rows: [
        ['<strong>Core idea</strong>', '<strong>Scene-first generation from scripts & videos</strong>', 'Voice-first studio suite'],
        ['<strong>Speech input</strong>', 'Prompt with quoted lines + ≤6 voice refs / scene image', 'Voice library + cloning, per 1K chars'],
        ['<strong>Video workflows</strong>', '<strong>Video-to-audio + 30-language dubbing</strong>', '—'],
        ['<strong>Separation</strong>', 'Dialogue / effects / music, prompt-defined stems', 'Vocal & instrument isolation'],
        ['<strong>Transcription</strong>', '—', 'Word-level STT with diarization'],
        ['<strong>Billing</strong>', 'Per second × duration', 'Per 1K chars / per minute'],
        ['<strong>Best for</strong>', '<strong>Complete audio beds for shorts, dubs and edits</strong>', 'Narration, assistants, subtitles']
      ],
      lead: 'Both run on FuseAITools credits with the price shown before you generate.',
      note: 'Choose <strong>Seed Audio</strong> when the deliverable is a whole soundtrack for a script or a video; choose <a href="/home/elevenlabs/multilingual-v2" class="seo-inline-link">ElevenLabs</a> for curated voices or <a href="/home/elevenlabs/audio-isolation" class="seo-inline-link">Audio Isolation</a> for quick vocal pulls.'
    },
    {
      type: 'faq',
      id: 'faq-heading',
      title: '❓ FAQ (Seed Audio 1.5)'
    },
    {
      type: 'workflows',
      id: 'workflows-heading',
      title: 'Seed Audio — Four Audio Workflows',
      lead: 'One family, four entries—each billed per second:',
      items: [
        {
          name: 'Seed Audio Text to Audio',
          title: 'Text to Audio',
          description: 'Quoted script to performed audio; ≤6 voice refs or a scene image; 1–3600s.',
          path: '/home/seed-audio/text-to-audio',
          icon: 'fas fa-font'
        },
        {
          name: 'Seed Audio Video to Audio',
          title: 'Video to Audio',
          description: 'Score an MP4/MOV clip with voiceover, dialogue and music from your prompt.',
          path: '/home/seed-audio/video-to-audio',
          icon: 'fas fa-film'
        },
        {
          name: 'Seed Audio Video Dubbing',
          title: 'Video Dubbing',
          description: 'Translate a zh/en video into 30 languages with timing kept.',
          path: '/home/seed-audio/video-dubbing',
          icon: 'fas fa-language'
        },
        {
          name: 'Seed Audio Separation',
          title: 'Audio Separation',
          description: 'Split any track into dialogue, effects and music—or your own stems.',
          path: '/home/seed-audio/audio-separation',
          icon: 'fas fa-cut'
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
      html: '🗣️ Need a curated voice library, sub-second latency or word-level transcripts? ElevenLabs covers it—<a href="/home/elevenlabs/multilingual-v2" class="seo-inline-link">Multilingual v2</a>, <a href="/home/elevenlabs/turbo-2-5" class="seo-inline-link">Turbo 2.5</a> and <a href="/home/elevenlabs/speech-to-text" class="seo-inline-link">Speech-to-Text</a>.'
    },
    {
      pricing: false,
      html: '🎬 Made audio for a clip? Generate the visuals next with <a href="/home/seedance/v2-6" class="seo-inline-link">Seedance 2.6</a> or score an AI short from <a href="/home/kling/4-0-keyframe-to-video" class="seo-inline-link">Kling 4.0 Keyframe to Video</a>—then bring the cut back to Seed Audio for dubbing.'
    }
  ],
  watchPathIncludes: '/home/seed-audio/'
}
