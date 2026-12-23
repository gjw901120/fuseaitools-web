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
  name: 'Kling 4.0 Reference to Video',
  description:
    'Kling 4.0 Reference to Video on FuseAITools—combine up to 10 images, 5 videos, 7 named subjects and 3 voices with a prompt up to 8000 chars, 3–30s at up to 4K HDR. Per-second no_video/with_video billing. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/kling/4-0-reference-to-video',
  keywords: ['Kling', 'Kuaishou', '4.0', 'Reference to Video', 'voice reference', 'subject elements', '4K HDR', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Reference to Video',
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'kling-4.0-reference-to-video', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
