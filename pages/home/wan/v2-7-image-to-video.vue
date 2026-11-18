<template>
  <HomeLayout>
    <div class="tool-page">
      <WanTool />
    </div>
    <template #below-main>
      <Wan27VideoSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import WanTool from '~/components/tools/WanTool.vue'
import Wan27VideoSeoContent from '~/components/tools/Wan27VideoSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Wan 2.7 Image to Video Generator',
  description:
    'Wan 2.7 image-to-video on FuseAITools—first/last frame, driving audio, 2–15s at 720p/1080p. Credit-based cloud generation.',
  category: 'video',
  route: '/home/wan/v2-7-image-to-video',
  keywords: ['Wan 2.7', 'Wan', 'image to video', 'first last frame video', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video Generation',
  offerDescription: 'Pay per video with credits.',
  priceFromApi: { modelKey: 'wan-2-7-image-to-video', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
