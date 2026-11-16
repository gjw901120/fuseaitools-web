<template>
  <HomeLayout>
    <div class="tool-page">
      <OmnihumanTool />
    </div>
    <template #below-main>
      <OmnihumanSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import OmnihumanTool from '~/components/tools/OmnihumanTool.vue'
import OmnihumanSeoContent from '~/components/tools/OmnihumanSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Omnihuman 1.5 Portrait Animation',
  description:
    'Omnihuman 1.5 Portrait Animation on FuseAITools—lip-sync a single portrait to your own audio (under 60s) with optional masks, 720p/1080p, fast mode and seed. Billed per second of audio duration. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/omnihuman/1-5',
  keywords: ['Omnihuman', 'ByteDance', '1.5', 'Portrait Animation', 'audio-driven', 'lip sync', 'talking head', 'digital human', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Portrait Animation',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'omnihuman-1-5', eligibleQuantityName: 'Credits Required' }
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
