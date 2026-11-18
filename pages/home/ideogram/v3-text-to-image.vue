<template>
  <HomeLayout>
    <div class="tool-page">
      <IdeogramTool />
    </div>
    <template #below-main>
      <IdeogramV3SeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import IdeogramTool from '~/components/tools/IdeogramTool.vue'
import IdeogramV3SeoContent from '~/components/tools/IdeogramV3SeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Ideogram V3 Text to Image Generator',
  description:
    'Ideogram V3 text-to-image on FuseAITools—TURBO/BALANCED/QUALITY speed, MagicPrompt, six aspect ratios, and negative prompts. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/ideogram/v3-text-to-image',
  keywords: ['Ideogram', 'V3', 'Text to Image', 'AI image generation', 'MagicPrompt', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Generation',
  offerDescription: 'Pay per image with credits.',
  priceFromApi: { modelKey: 'ideogram-v3-text-to-image', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
