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
  name: 'PixVerse V6 Extend',
  description:
    'PixVerse V6 Extend on FuseAITools—continue any successful PixVerse V6 task by its task ID. Add a prompt (3–5000 chars), pick quality 360p–1080p, a 1–15s extension, synced audio and a required seed. Billed per second × quality × audio. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/pixverse/v6-extend',
  keywords: ['PixVerse', 'PixVerse V6', 'extend', 'video extend', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'pixverse-v6-extend', eligibleQuantityName: 'Credits Required' }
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
