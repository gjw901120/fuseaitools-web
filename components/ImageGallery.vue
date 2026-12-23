<template>
  <section class="image-gallery">
    <div class="simply-container">
      <div class="gallery-header">
        <h2 class="gallery-title">100+ AI Models on FuseAI Tools</h2>
        <p class="gallery-description">
          Chat, image, video, and audio tools in one place—open a model hub below to generate with credits shown before each run.
        </p>
      </div>
      
      <div class="gallery-categories">
        <div class="categories-list">
          <!-- Chat Row -->
          <div class="category-row-item">
            <div class="category-label chat-label">Chat</div>
            <div class="category-items">
              <article v-for="item in chatModels" :key="item.title">
                <NuxtLink :to="item.route" class="gallery-item" @click="scrollToTop">
                  <div class="logo-card">
                    <div class="logo-wrapper">
                      <img :src="item.logo" :alt="item.title" class="model-logo" loading="lazy" decoding="async" />
                    </div>
                    <h3 class="model-title">{{ item.title }}</h3>
                  </div>
                </NuxtLink>
              </article>
            </div>
          </div>

          <!-- Image Row -->
          <div class="category-row-item">
            <div class="category-label image-label">Image</div>
            <div class="category-items">
              <article v-for="item in imageModels" :key="item.title">
                <NuxtLink :to="item.route" class="gallery-item" @click="scrollToTop">
                  <div class="logo-card">
                    <div class="logo-wrapper">
                      <img :src="item.logo" :alt="item.title" class="model-logo" loading="lazy" decoding="async" />
                    </div>
                    <h3 class="model-title">{{ item.title }}</h3>
                  </div>
                </NuxtLink>
              </article>
            </div>
          </div>

          <!-- Audio Row -->
          <div class="category-row-item">
            <div class="category-label audio-label">Audio</div>
            <div class="category-items">
              <article v-for="item in audioModels" :key="item.title">
                <NuxtLink :to="item.route" class="gallery-item" @click="scrollToTop">
                  <div class="logo-card">
                    <div class="logo-wrapper">
                      <img :src="item.logo" :alt="item.title" class="model-logo" loading="lazy" decoding="async" />
                    </div>
                    <h3 class="model-title">{{ item.title }}</h3>
                  </div>
                </NuxtLink>
              </article>
            </div>
          </div>

          <!-- Video Row -->
          <div class="category-row-item">
            <div class="category-label video-label">Video</div>
            <div class="category-items">
              <article v-for="item in videoModels" :key="item.title">
                <NuxtLink :to="item.route" class="gallery-item" @click="scrollToTop">
                  <div class="logo-card">
                    <div class="logo-wrapper">
                      <img :src="item.logo" :alt="item.title" class="model-logo" loading="lazy" decoding="async" />
                    </div>
                    <h3 class="model-title">{{ item.title }}</h3>
                  </div>
                </NuxtLink>
              </article>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const router = useRouter()
const midjourneyEnabled = Boolean(useRuntimeConfig().public.midjourneyEnabled)

const scrollToTop = () => {
  setTimeout(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }, 100)
}

/** Video 行使用显式 router.push，避免 NuxtLink 在部分环境下不跳转（如 Hailuo、Kling） */
const goToVideo = (route) => {
  if (route) router.push(route)
  scrollToTop()
}

const chatModels = ref([
  {
    title: 'GPT',
    logo: '/tools-logo/ChatGpt.png',
    route: '/home/gpt'
  },
  {
    title: 'Deepseek',
    logo: '/tools-logo/Deepseek.png',
    route: '/home/deepseek'
  },
  {
    title: 'Claude',
    logo: '/tools-logo/Claude.png',
    route: '/home/claude'
  },
  {
    title: 'Gemini',
    logo: '/tools-logo/Gemini.png',
    route: '/home/gemini'
  },
  // Grok 图像/视频工具也叫 Grok，Chat 通道沿用后端 models_category 名称 'Grok Chat' 以示区分
  {
    title: 'Grok Chat',
    logo: '/tools-logo/Grok.png',
    route: '/home/grok-chat'
  },
  {
    title: 'Kimi',
    logo: '/tools-logo/Kimi.svg',
    route: '/home/kimi'
  }
])

const imageModelsList = [
  {
    title: 'Midjourney',
    logo: '/tools-logo/Midjourney.png',
    route: '/home/midjourney'
  },
  {
    title: 'GPT 4o Image',
    logo: '/tools-logo/ChatGPT4OImage.png',
    route: '/home/gpt-4o-image'
  },
  {
    title: 'GPT Image',
    logo: '/tools-logo/GPTImage.png',
    route: '/home/gpt-image'
  },
  {
    title: 'Ideogram',
    logo: '/tools-logo/Ideogram.png',
    route: '/home/ideogram'
  },
  {
    title: 'Flux Kontext',
    logo: '/tools-logo/FluxKontext.png',
    route: '/home/flux-kontext'
  },
  {
    title: 'Nano Banana',
    logo: '/tools-logo/NanoBanana.png',
    route: '/home/nano-banana'
  },
  {
    title: 'Seedream',
    logo: '/tools-logo/Seedream.png',
    route: '/home/seedream'
  },
  {
    title: 'Wan',
    logo: '/tools-logo/Wan.png',
    route: '/home/wan'
  },
  {
    title: 'Qwen',
    logo: '/tools-logo/QWen.png',
    route: '/home/qwen'
  },
  {
    title: 'Imagen4',
    logo: '/tools-logo/Imagen4.png',
    route: '/home/imagen4'
  },
  {
    title: 'Grok',
    logo: '/tools-logo/Grok.png',
    route: '/home/grok'
  },
  {
    // 与 Video 行同指聚合页（同 Grok 模式）；工具页内 4.0 Image 已通过 routeKey KlingImage 归入 Image 分类
    title: 'Kling',
    logo: '/tools-logo/Kling.png',
    route: '/home/kling'
  }
]

const imageModels = computed(() =>
  midjourneyEnabled ? imageModelsList : imageModelsList.filter((m) => m.title !== 'Midjourney')
)

const audioModels = ref([
  {
    title: 'Suno',
    logo: '/tools-logo/suno.png',
    route: '/home/suno'
  },
  {
    title: 'Elevenlabs',
    logo: '/tools-logo/Elevenlabs.png',
    route: '/home/elevenlabs'
  },
  {
    title: 'SeedAudio',
    logo: '/tools-logo/Seed.png',
    route: '/home/seed-audio'
  }
])

const videoModels = ref([
  {
    title: 'Veo3',
    logo: '/tools-logo/Veo.png',
    route: '/home/veo3'
  },
  {
    title: 'Runway',
    logo: '/tools-logo/Runway.png',
    route: '/home/runway'
  },
  {
    title: 'Luma',
    logo: '/tools-logo/Luma.png',
    route: '/home/luma'
  },
  {
    title: 'Sora',
    logo: '/tools-logo/sora.png',
    route: '/home/sora'
  },
  {
    title: 'Wan',
    logo: '/tools-logo/Wan.png',
    route: '/home/wan'
  },
  {
    title: 'Seedance',
    logo: '/tools-logo/Seedance.png',
    route: '/home/seedance'
  },
  {
    title: 'Hailuo',
    logo: '/tools-logo/Hailuo.png',
    route: '/home/hailuo'
  },
  {
    title: 'Kling',
    logo: '/tools-logo/Kling.png',
    route: '/home/kling'
  },
  {
    title: 'HappyHorse',
    logo: '/tools-logo/HappyHorse.png',
    route: '/home/happy-horse'
  },
  {
    title: 'Grok',
    logo: '/tools-logo/Grok.png',
    route: '/home/grok'
  },
  {
    title: 'Omnihuman',
    logo: '/tools-logo/Omnihuman.png',
    route: '/home/omnihuman'
  },
  {
    title: 'GeminiOmni',
    logo: '/tools-logo/GeminiOmni.svg',
    route: '/home/gemini-omni'
  },
  {
    title: 'Vidu',
    logo: '/tools-logo/Vidu.png',
    route: '/home/vidu'
  },
  {
    title: 'PixVerse',
    logo: '/tools-logo/PixVerse.svg',
    route: '/home/pixverse'
  },
  {
    title: 'HappyWan',
    logo: '/tools-logo/HappyWan.png',
    route: '/home/happywan'
  }
])
</script>

<style scoped>
.image-gallery {
  padding: 80px 0;
  background: var(--flux-bg);
  border-top: 1px solid var(--flux-border-subtle);
}

.gallery-header {
  text-align: center;
  margin-bottom: 60px;
}

.gallery-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--flux-foreground);
  margin-bottom: 1rem;
}

.gallery-description {
  font-size: 1.2rem;
  color: var(--flux-muted);
  max-width: 600px;
  margin: 0 auto;
}

.gallery-categories {
  display: flex;
  flex-direction: column;
  gap: 21px; /* 30px * 0.7 */
}

.categories-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.category-row-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
  width: 100%;
}

.category-label {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 17.28px 28.8px;
  background: var(--flux-card);
  color: var(--flux-muted);
  border-radius: 11.52px;
  font-size: 1.296rem;
  font-weight: 600;
  text-transform: capitalize;
  text-align: center;
  min-width: 144px;
  flex-shrink: 0;
  min-height: 100px;
  box-sizing: border-box;
  border: 1px solid var(--flux-border);
}

.chat-label {
  background: hsla(200, 90%, 42%, 0.12);
  color: hsl(200, 90%, 65%);
  border-left: 4px solid hsl(200, 90%, 42%);
}

.image-label {
  background: hsla(38, 92%, 50%, 0.12);
  color: hsl(38, 92%, 65%);
  border-left: 4px solid hsl(38, 92%, 50%);
}

.audio-label {
  background: hsla(330, 70%, 50%, 0.12);
  color: hsl(330, 70%, 70%);
  border-left: 4px solid hsl(330, 70%, 50%);
}

.video-label {
  background: hsla(173, 80%, 40%, 0.12);
  color: hsl(173, 80%, 55%);
  border-left: 4px solid var(--flux-primary);
}

.category-items {
  display: flex;
  flex-direction: row;
  gap: 20px; /* 间隔加大2倍：10px * 2 */
  align-items: center;
  flex-wrap: wrap;
  flex: 1;
}

.category-items article {
  display: flex;
  margin: 0;
  padding: 0;
}

.gallery-item {
  position: relative;
  border-radius: 11.52px;
  overflow: hidden;
  box-shadow: 0 2px 12px hsla(0, 0%, 0%, 0.25);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  width: 150px;
  height: 100px;
  flex: 0 0 150px;
  text-decoration: none;
  display: block;
  cursor: pointer;
  pointer-events: auto;
  border: 1px solid var(--flux-border);
}

.gallery-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px var(--flux-primary-glow);
  border-color: var(--flux-primary);
}

.logo-card {
  background: var(--flux-card);
  backdrop-filter: blur(10px);
  padding: 8px 6px;
  text-align: center;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border: none;
}

.logo-wrapper {
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
  background: var(--flux-bg-elevated);
  border-radius: 6px;
  padding: 6px;
}

.model-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.model-title {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--flux-foreground);
  margin: 0;
}


@media (max-width: 768px) {
  .category-tabs-row {
    gap: 10px;
  }

  .category-tab {
    padding: 8px 16px;
    font-size: 0.9rem;
    min-width: 80px;
  }

  .category-content-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .category-row {
    gap: 20px;
  }
  
  .gallery-title {
    font-size: 2rem;
  }
  
  .gallery-item {
    width: 100%;
    max-width: 100%;
  }
}
</style>
