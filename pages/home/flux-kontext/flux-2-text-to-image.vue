<template>
  <HomeLayout>
    <div class="tool-page">
      <FluxKontextTool />
    </div>
    <template #below-main>
      <FluxKontextV2SeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import FluxKontextTool from '~/components/tools/FluxKontextTool.vue'
import FluxKontextV2SeoContent from '~/components/tools/FluxKontextV2SeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Flux 2 Text to Image Generator',
  description:
    'Flux 2 text-to-image on FuseAITools—prompts 3–5000 chars, 1K/2K resolution, eight aspect ratios plus auto. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/flux-kontext/flux-2-text-to-image',
  keywords: ['Flux 2', 'Text to Image', 'Black Forest Labs', '1K 2K image', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Generation',
  offerDescription: 'Pay per image with credits.',
  priceFromApi: { modelKey: 'flux-2-text-to-image', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
