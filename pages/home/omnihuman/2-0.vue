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
  name: 'Omnihuman 2.0 Audio to Video',
  description:
    'Omnihuman 2.0 Audio to Video on FuseAITools—animate one source image from an audio track of 4–300 seconds with an optional prompt and watermark toggle. Billed per second of audio duration. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/omnihuman/2-0',
  keywords: ['Omnihuman', 'ByteDance', '2.0', 'Audio to Video', 'audio-driven', 'lip sync', 'digital human', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Audio to Video',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'omnihuman-2-0', eligibleQuantityName: 'Credits Required' }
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
