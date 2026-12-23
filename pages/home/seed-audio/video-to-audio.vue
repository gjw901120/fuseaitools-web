<template>
  <HomeLayout>
    <div class="tool-page">
      <SeedAudioTool />
    </div>
    <template #below-main>
      <SeedAudioSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import SeedAudioTool from '~/components/tools/SeedAudioTool.vue'
import SeedAudioSeoContent from '~/components/tools/SeedAudioSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Seed Audio 1.5 Video to Audio',
  description:
    'Seed Audio 1.5 Video to Audio on FuseAITools—score an MP4/MOV clip (4–360s, ≤200MB) with voiceover, dialogue and music from a prompt, up to 6 reference voices. Billed per second. 10 free credits on sign-up.',
  category: 'audio',
  route: '/home/seed-audio/video-to-audio',
  keywords: ['Seed Audio', 'ByteDance', 'video to audio', 'AI voiceover', 'sound design', 'video scoring', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Audio Generation',
  offerDescription: 'Pay per second of audio with credits.',
  priceFromApi: { modelKey: 'seed-audio-1-5-video-to-audio', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
