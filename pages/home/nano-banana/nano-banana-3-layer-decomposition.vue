<template>
  <HomeLayout>
    <div class="tool-page">
      <NanoBananaTool />
    </div>
    <template #below-main>
      <NanoBananaSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import NanoBananaTool from '~/components/tools/NanoBananaTool.vue'
import NanoBananaSeoContent from '~/components/tools/NanoBananaSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Nano Banana 3 Layer Decomposition',
  description:
    'Nano Banana 3 Layer Decomposition on FuseAITools—split one image into a base layer plus 3–6 editable PNG element layers, up to 8K. Fixed per-resolution credit price. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/nano-banana/nano-banana-3-layer-decomposition',
  keywords: ['Nano Banana 3', 'layer decomposition', 'image layers', 'design assets', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Editing',
  offerDescription: 'Pay per decomposition with credits.',
  priceFromApi: { modelKey: 'nano-banana-3-layer-decomposition', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
