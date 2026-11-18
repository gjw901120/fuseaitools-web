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
  name: 'PixVerse V6 Reference to Video',
  description:
    'PixVerse V6 Reference to Video on FuseAITools—fuse 1–7 named reference images (subject/background), cited in the prompt as @ref_name. Add an aspect ratio, quality 360p–1080p, 1–15s, synced audio and seed. Billed per second × quality × audio. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/pixverse/v6-reference-to-video',
  keywords: ['PixVerse', 'PixVerse V6', 'reference to video', 'multi reference', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video',
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'pixverse-v6-reference-to-video', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
