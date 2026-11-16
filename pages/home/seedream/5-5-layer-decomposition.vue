<template>
  <HomeLayout>
    <div class="tool-page">
      <SeedreamTool />
    </div>
    <template #below-main>
      <Seedream55SeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import SeedreamTool from '~/components/tools/SeedreamTool.vue'
import Seedream55SeoContent from '~/components/tools/Seedream55SeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Seedream 5.5 Layer Decomposition',
  description: 'Seedream 5.5 Layer Decomposition on FuseAITools—split one source image into editable PNG layers, with optional <bbox> targeting, Max Images (2-100) and text recognition, billed by resolution at 1K/1.5K/2K. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/seedream/5-5-layer-decomposition',
  keywords: ['Seedream 5.5', 'layer decomposition', 'image layers', 'ByteDance', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Generation',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Billed by resolution (1K/1.5K/2K) with credits.',
  priceFromApi: { modelKey: 'seedream-5-5-layer-decomposition', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>

<style scoped>
.tool-page { width: 100%; height: auto; overflow: visible; }
</style>
