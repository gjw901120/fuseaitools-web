<template>
  <HomeLayout>
    <div class="tool-page">
      <GrokTool />
    </div>
    <template #below-main>
      <GrokVideoSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import GrokTool from '~/components/tools/GrokToolCore.vue'
import GrokVideoSeoContent from '~/components/tools/GrokVideoSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Grok Video Upscale',
  description:
    'Grok Imagine upscale on FuseAITools—enhance a completed Grok generation by task ID and upscale the output to 720p or 1080p. Credits match the source resolution, duration, and target. 10 free credits on sign-up.',
  category: 'video',
  route: '/home/grok/upscale',
  keywords: ['Grok', 'Grok Imagine', 'xAI', 'Video Upscale', 'AI video enhancement', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Video Generation',
  offerDescription: 'Pay per video with credits.',
  priceFromApi: { modelKey: 'grok-imagine-upscale', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
