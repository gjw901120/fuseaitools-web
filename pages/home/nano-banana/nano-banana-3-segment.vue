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
  name: 'Nano Banana 3 Object Segmentation',
  description:
    'Nano Banana 3 Segment on FuseAITools—cut 1–6 objects out of one image as transparent PNGs by text description or a red-marked annotation image, up to 8K. Fixed per-resolution price. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/nano-banana/nano-banana-3-segment',
  keywords: ['Nano Banana 3', 'object segmentation', 'background removal', 'transparent PNG', 'cut out image', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Editing',
  offerDescription: 'Pay per segmentation with credits.',
  priceFromApi: { modelKey: 'nano-banana-3-segment', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
