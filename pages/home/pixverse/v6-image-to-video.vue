<template>
  <HomeLayout>
    <div class="tool-page">
      <PixverseTool />
    </div>
    <template #below-main>
      <PixverseSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import PixverseTool from '~/components/tools/PixverseTool.vue'
import PixverseSeoContent from '~/components/tools/PixverseSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'PixVerse V6 Image to Video',
  description:
    'PixVerse V6 Image to Video on FuseAITools—animate 1–2 images (the first is the opening frame) with an optional effect template ID. Prompt 3–5000 chars, quality 360p–1080p, 1–15s, synced audio, multi-clip and seed. Billed per second × quality × audio. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/pixverse/v6-image-to-video',
  keywords: ['PixVerse', 'PixVerse V6', 'image to video', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'pixverse-v6-image-to-video', eligibleQuantityName: 'Credits Required' }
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
