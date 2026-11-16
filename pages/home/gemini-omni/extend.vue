<template>
  <HomeLayout>
    <div class="tool-page">
      <GeminiOmniTool />
    </div>
    <template #below-main>
      <GeminiOmniSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import GeminiOmniTool from '~/components/tools/GeminiOmniTool.vue'
import GeminiOmniSeoContent from '~/components/tools/GeminiOmniSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'GeminiOmni 1.2 Extend',
  description:
    'GeminiOmni 1.2 Extend on FuseAITools—continue any completed Gemini Omni Flash 1.2 clip by a new 3–10s segment. Add a prompt and up to 3 reference images; resolution inherits the 360p/720p source and credits bill per second × source resolution. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/gemini-omni/extend',
  keywords: ['GeminiOmni', 'Gemini Omni Flash', 'Google', 'extend', 'video extend', 'continue clip', 'reference images', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video Extend',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'gemini-omni-flash-1-2-extend', eligibleQuantityName: 'Credits Required' }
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
