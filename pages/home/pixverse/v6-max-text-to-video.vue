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
  name: 'PixVerse V6 Max Text to Video',
  description:
    'PixVerse V6 Max Text to Video on FuseAITools—the Max-tier generator from a prompt (1–5000 chars) across 8 aspect ratios at 360p–1080p, 1–15s, with optional synced audio and seed. Billed per second × quality × audio. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/pixverse/v6-max-text-to-video',
  keywords: ['PixVerse', 'PixVerse V6 Max', 'text to video', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'pixverse-v6-max-text-to-video', eligibleQuantityName: 'Credits Required' }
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
