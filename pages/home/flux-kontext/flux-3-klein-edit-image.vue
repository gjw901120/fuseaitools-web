<template>
  <HomeLayout>
    <div class="tool-page">
      <FluxKontextTool />
    </div>
    <template #below-main>
      <Flux3KleinSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import FluxKontextTool from '~/components/tools/FluxKontextTool.vue'
import Flux3KleinSeoContent from '~/components/tools/Flux3KleinSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Flux 3 Klein Image Editing Generator',
  description:
    'Flux 3 Klein image editing on FuseAITools—upload 1–10 reference images, prompt up to 5000 chars, 1K/2K/4K resolution, nine aspect ratios plus auto, and 1–4 outputs. Credits scale by resolution and image count. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/flux-kontext/flux-3-klein-edit-image',
  keywords: ['Flux 3 Klein', 'Image Editing', 'Black Forest Labs', 'multi-reference', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Generation',
  offerDescription: 'Pay per image with credits.',
  priceFromApi: { modelKey: 'flux-3-klein-edit-image', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
