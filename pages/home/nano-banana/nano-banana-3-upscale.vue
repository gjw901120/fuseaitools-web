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
  name: 'Nano Banana 3 Image Upscaler',
  description:
    'Nano Banana 3 Upscale on FuseAITools—enlarge any image to 2K, 4K, or 8K with JPEG, PNG, or WebP output. Fixed per-target-resolution credit price. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/nano-banana/nano-banana-3-upscale',
  keywords: ['Nano Banana 3', 'image upscaler', '4K upscale', '8K upscale', 'AI upscaling', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Editing',
  offerDescription: 'Pay per upscale with credits.',
  priceFromApi: { modelKey: 'nano-banana-3-upscale', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
