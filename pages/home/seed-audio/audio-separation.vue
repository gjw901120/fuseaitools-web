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
  name: 'Seed Audio 1.5 Audio Separation',
  description:
    'Seed Audio 1.5 Audio Separation on FuseAITools—split any MP3/WAV track (2–360s, ≤90MB) into dialogue, effects and music, or describe custom stems in a prompt. Billed per second. 10 free credits on sign-up.',
  category: 'audio',
  route: '/home/seed-audio/audio-separation',
  keywords: ['Seed Audio', 'ByteDance', 'audio separation', 'stem separation', 'vocal remover', 'sound effects isolation', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Audio Separation',
  offerDescription: 'Pay per second of audio with credits.',
  priceFromApi: { modelKey: 'seed-audio-1-5-audio-separation', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
