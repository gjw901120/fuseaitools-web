<template>
  <HomeLayout>
    <div class="tool-page">
      <SeedanceTool />
    </div>
    <template #below-main>
      <SeedanceV26SeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import SeedanceTool from '~/components/tools/SeedanceTool.vue'
import SeedanceV26SeoContent from '~/components/tools/SeedanceV26SeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Seedance 2.6 Generator',
  description:
    'Seedance 2.6 on FuseAITools—the flagship multimodal video model with 4K output, up to 30 reference images, 10 reference videos/audios, omni reference tasks (reference/edit/extend) and MP4/MOV export. 4–30s clips. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/seedance/v2-6',
  keywords: ['Seedance 2.6', '4K AI video', 'multimodal video generation', 'omni reference', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video Generation',
  offerDescription: 'Pay per video with credits.',
  priceFromApi: { modelKey: 'seedance-2-6', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
