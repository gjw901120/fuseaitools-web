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
  name: 'Seed Audio 1.5 Text to Audio',
  description:
    'Seed Audio 1.5 Text to Audio on FuseAITools—turn a quoted script (≤10000 chars) into performed audio with up to 6 voice references or a scene image, MP3/WAV output, 1–3600s billed per second. 10 free credits on sign-up.',
  category: 'audio',
  route: '/home/seed-audio/text-to-audio',
  keywords: ['Seed Audio', 'ByteDance', 'text to audio', 'AI voice', 'voice reference', 'sound generation', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Text to Speech',
  offerDescription: 'Pay per second of audio with credits.',
  priceFromApi: { modelKey: 'seed-audio-1-5-text-to-audio', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
