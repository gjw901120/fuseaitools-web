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
  name: 'Seed Audio 1.5 Video Dubbing',
  description:
    'Seed Audio 1.5 Video Dubbing on FuseAITools—translate and re-voice a Chinese or English video into 30 languages with original timing kept. MP4/MOV 4–360s, billed per second. 10 free credits on sign-up.',
  category: 'audio',
  route: '/home/seed-audio/video-dubbing',
  keywords: ['Seed Audio', 'ByteDance', 'video dubbing', 'AI dubbing', 'video translation', 'multilingual voiceover', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Audio Dubbing',
  offerDescription: 'Pay per second of audio with credits.',
  priceFromApi: { modelKey: 'seed-audio-1-5-video-dubbing', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
