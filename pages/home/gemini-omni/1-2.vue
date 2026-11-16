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
  name: 'GeminiOmni 1.2 Video',
  description:
    'GeminiOmni 1.2 Video on FuseAITools—Google Gemini Omni Flash 1.2 unified entry: text, up to 6 reference images, character IDs, first/last frame or video edit. Duration 3–15s, resolution 360p–4k, billed per second × resolution. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/gemini-omni/1-2',
  keywords: ['GeminiOmni', 'Gemini Omni Flash', 'Google', 'unified entry', 'text to video', 'reference to video', 'first last frame', 'video edit', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'gemini-omni-flash-1-2', eligibleQuantityName: 'Credits Required' }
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
