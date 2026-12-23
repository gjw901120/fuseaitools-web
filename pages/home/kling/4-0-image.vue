<template>
  <HomeLayout>
    <div class="tool-page">
      <KlingTool />
    </div>
    <template #below-main>
      <Kling40ImageSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import KlingTool from '~/components/tools/KlingTool.vue'
import Kling40ImageSeoContent from '~/components/tools/Kling40ImageSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Kling 4.0 Image',
  description:
    'Kling 4.0 Image on FuseAITools—one entry for text-to-image, image-to-image and subject referencing: prompts up to 20000 chars, up to 10 references or subjects, 2K/4K/8K output and series mode with 1–10 images. Billed per image. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/kling/4-0-image',
  keywords: ['Kling', 'Kuaishou', '4.0 Image', 'text to image', 'image to image', 'subject reference', 'series mode', '8K', 'AI image', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Generation',
  offerDescription: 'Pay per image with credits.',
  priceFromApi: { modelKey: 'kling-4-0-image', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
