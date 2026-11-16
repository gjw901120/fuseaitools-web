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
  name: 'Vidu Q4 Reference to Video',
  description:
    'Vidu Q4 Reference to Video on FuseAITools—compose a scene from 1–15 reference images plus up to 3 MP3 voice clips, with a prompt that cites inputs by order. Duration 3–16s, resolution 540p–4k, aspect ratio, synced audio, billed per second × resolution. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/vidu/q4-reference-to-video',
  keywords: ['Vidu', 'Vidu Q4', 'reference to video', 'multi character', 'voice clip', 'AI video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'vidu-q4-reference-to-video', eligibleQuantityName: 'Credits Required' }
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
