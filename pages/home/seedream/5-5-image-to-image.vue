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
  name: 'Seedream 5.5 Image to Image',
  description: 'Seedream 5.5 Image to Image on FuseAITools—edit or composite 1 to 10 reference images with a prompt up to 5000 chars, optional aspect ratio including auto, background control and resolution-billed 1K/1.5K/2K output. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/seedream/5-5-image-to-image',
  keywords: ['Seedream 5.5', 'image to image', 'ByteDance', 'image editing', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Generation',
  offers: { price: '0', priceCurrency: 'USD' },
  offerDescription: 'Billed by resolution (1K/1.5K/2K) with credits.',
  priceFromApi: { modelKey: 'seedream-5-5-image-to-image', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>

<style scoped>
.tool-page { width: 100%; height: auto; overflow: visible; }
</style>
