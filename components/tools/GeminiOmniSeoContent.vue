<template>
  <ToolSeoContent :data="seo" />
</template>

<script setup>
import ToolSeoContent from '~/components/tools/ToolSeoContent.vue'
import seo from '~/data/seo/gemini-omni.js'
</script>

<style src="~/assets/css/tool-seo-content.css"></style>
