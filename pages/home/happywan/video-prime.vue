<template>
  <HomeLayout>
    <div class="tool-page">
      <HappyWanTool />
    </div>
    <template #below-main>
      <HappyWanSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import HappyWanTool from '~/components/tools/HappyWanTool.vue'
import HappyWanSeoContent from '~/components/tools/HappyWanSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'HappyWan Prime Video',
  description:
    'HappyWan Prime Video on FuseAITools—the premium lane of the HappyWan unified entry: identical inputs plus 4K output with HDR, UHD/DCI ratios and separate input-video pricing. Duration 2–45s, 480p–4K, billed per second × resolution × input scene. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/happywan/video-prime',
  keywords: ['HappyWan Prime', 'HappyWan video', '4K AI video', 'HDR video', 'reference to video', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video',
  offerDescription: 'Pay per second with credits.',
  priceFromApi: { modelKey: 'happywan-video-prime', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
