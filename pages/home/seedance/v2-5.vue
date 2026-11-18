<template>
  <HomeLayout>
    <div class="tool-page">
      <SeedanceTool />
    </div>
    <template #below-main>
      <SeedanceV25SeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import SeedanceTool from '~/components/tools/SeedanceTool.vue'
import SeedanceV25SeoContent from '~/components/tools/SeedanceV25SeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Seedance 2.5 Generator',
  description:
    'Seedance 2.5 on FuseAITools—multimodal video with first/last frame and up to 3 reference videos. 4–30s at 480p/720p/1080p, prompts up to 20,000 chars. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/seedance/v2-5',
  keywords: ['Seedance 2.5', 'multimodal video', 'AI video generation', 'first last frame', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video Generation',
  offerDescription: 'Pay per video with credits.',
  priceFromApi: { modelKey: 'seedance-2-5', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
