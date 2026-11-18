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
  name: 'Ideogram V3 Reframe',
  description:
    'Ideogram V3 reframe on FuseAITools—new square, portrait, or landscape aspect ratios from one image, 1–4 outputs. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/ideogram/v3-reframe',
  keywords: ['Ideogram', 'V3', 'Reframe', 'aspect ratio', 'AI image reframe', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Generation',
  offerDescription: 'Pay per image with credits.',
  priceFromApi: { modelKey: 'ideogram-v3-reframe', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
