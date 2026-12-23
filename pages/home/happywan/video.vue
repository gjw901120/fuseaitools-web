<template>
  <HomeLayout>
    <div class="tool-page">
      <HappyWanTool />
    </div>
    <template #below-main>
      <HappyWanSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import HappyWanTool from '~/components/tools/HappyWanTool.vue'
import HappyWanSeoContent from '~/components/tools/HappyWanSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'HappyWan Video',
  description:
    'HappyWan Video on FuseAITools—one unified entry for text-to-video, first/last-frame and full reference generation (up to 50 images, 10 videos, 10 audio clips) with auto/reference/edit/extend task types. Duration 2–45s, 480p–1080p, billed per second × resolution. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/happywan/video',
  keywords: ['HappyWan', 'HappyWan video', 'AI video', 'text to video', 'reference to video', 'video edit', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video',
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'happywan-video', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
