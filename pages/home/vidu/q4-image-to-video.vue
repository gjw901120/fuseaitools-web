<template>
  <HomeLayout>
    <div class="tool-page">
      <ViduTool />
    </div>
    <template #below-main>
      <ViduSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import ViduTool from '~/components/tools/ViduTool.vue'
import ViduSeoContent from '~/components/tools/ViduSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Vidu Q4 Image to Video',
  description:
    'Vidu Q4 Image to Video on FuseAITools—animate a single first-frame image into motion and inherit its aspect ratio. Optional motion prompt, duration 3–16s, resolution 540p–4k, synced audio, billed per second × resolution. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/vidu/q4-image-to-video',
  keywords: ['Vidu', 'Vidu Q4', 'image to video', 'first frame', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'vidu-q4-image-to-video', eligibleQuantityName: 'Credits Required' }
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
