<template>
  <HomeLayout>
    <div class="tool-page">
      <KlingTool />
    </div>
    <template #below-main>
      <Kling40SeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import KlingTool from '~/components/tools/KlingTool.vue'
import Kling40SeoContent from '~/components/tools/Kling40SeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Kling 4.0 Keyframe to Video',
  description:
    'Kling 4.0 Keyframe to Video on FuseAITools—chain a first frame, up to 8 middle keyframes and a last frame with a prompt up to 8000 chars, 3–30s at 720p/1080p/4K with optional HDR. Billed per second. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/kling/4-0-keyframe-to-video',
  keywords: ['Kling', 'Kuaishou', '4.0', 'Keyframe to Video', 'middle keyframes', 'first frame', 'last frame', '4K HDR', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Keyframe to Video',
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'kling-4.0-keyframe-to-video', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
