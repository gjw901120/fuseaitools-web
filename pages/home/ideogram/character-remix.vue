<template>
  <HomeLayout>
    <div class="tool-page">
      <IdeogramTool />
    </div>
    <template #below-main>
      <IdeogramCharacterSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import IdeogramTool from '~/components/tools/IdeogramTool.vue'
import IdeogramCharacterSeoContent from '~/components/tools/IdeogramCharacterSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Ideogram Character Remix',
  description:
    'Ideogram Character Remix on FuseAITools—reference + strength-controlled remix, 1–4 outputs, negative prompt. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/ideogram/character-remix',
  keywords: ['Ideogram', 'Character Remix', 'strength', 'consistent character', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Generation',
  offerDescription: 'Pay per image with credits.',
  priceFromApi: { modelKey: 'ideogram-character-remix', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
