<template>
  <HomeLayout>
    <div class="tool-page">
      <KlingTool />
    </div>
    <template #below-main>
      <Kling40FlashSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import KlingTool from '~/components/tools/KlingTool.vue'
import Kling40FlashSeoContent from '~/components/tools/Kling40FlashSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Kling 4.0 Flash Keyframe to Video',
  description:
    'Kling 4.0 Flash Keyframe to Video on FuseAITools—animate an optional @first_frame image with a prompt up to 8000 chars, 3–20s at 720p/1080p. Billed per second at the selected resolution. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/kling/4-0-flash-keyframe-to-video',
  keywords: ['Kling', 'Kuaishou', '4.0 Flash', 'Keyframe to Video', 'first frame', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Keyframe to Video',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'kling-4.0-flash-keyframe-to-video', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>

<style scoped>
.tool-page {
  width: 100%;
  height: auto;
  min-height: 100%;
  overflow: visible;
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
}
</style>
