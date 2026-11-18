<template>
  <HomeLayout>
    <div class="tool-page">
      <NanoBananaTool />
    </div>
    <template #below-main>
      <NanoBananaSeoContent />
    </template>
  </HomeLayout>
</template>

<script setup>
import NanoBananaTool from '~/components/tools/NanoBananaTool.vue'
import NanoBananaSeoContent from '~/components/tools/NanoBananaSeoContent.vue'
import { useToolSEOAsync } from '~/composables/useToolSEO'

const seoConfig = await useToolSEOAsync({
  name: 'Nano Banana 2 Lite Image Generator',
  description:
    'Nano Banana 2 Lite on FuseAITools—unified text-to-image & image-to-image in one mode, prompts up to 20k chars, optional 0–10 references, fifteen aspect ratios, single flat price. 10 free credits on sign-up.',
  category: 'image',
  route: '/home/nano-banana/nano-banana-2-lite',
  keywords: ['Nano Banana 2 Lite', 'text to image', 'image to image', 'AI image generation', 'FuseAITools'],
  applicationCategory: 'MultimediaApplication',
  applicationSubCategory: 'Image Generation',
  offerDescription: 'Pay per image with credits.',
  priceFromApi: { modelKey: 'nano-banana-2-lite', eligibleQuantityName: 'Credits Required' }
})
useHead(seoConfig)
</script>
