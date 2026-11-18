<template>
  <HomeLayout>
    <div class="tool-page">
      <GrokTool />
    </div>
    <template #below-main>
      <GrokImageSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import GrokTool from '~/components/tools/GrokToolCore.vue'
import GrokImageSeoContent from '~/components/tools/GrokImageSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Grok Text to Image',
  description:
    'Grok Imagine text-to-image on FuseAITools—xAI still generation from prompts up to 5000 characters, 1:1 output. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/grok/text-to-image',
  keywords: ['Grok', 'Grok Imagine', 'xAI', 'Text to Image', 'AI image generation', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Generation',
  offerDescription: 'Pay per image with credits.',
  priceFromApi: { modelKey: 'grok-imagine-text-to-image', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
