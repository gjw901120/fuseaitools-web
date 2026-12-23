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
  name: 'Nano Banana 3 Image Generator',
  description:
    'Nano Banana 3 on FuseAITools—unified text-to-image and image editing with up to 14 references, optional video reference and mask editing. 1K/2K/4K/8K output billed per resolution. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/nano-banana/nano-banana-3',
  keywords: ['Nano Banana 3', '4K image generation', '8K image', 'mask editing', 'AI image generation', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Generation',
  offerDescription: 'Pay per image with credits.',
  priceFromApi: { modelKey: 'nano-banana-3', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
