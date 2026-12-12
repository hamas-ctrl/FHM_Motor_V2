<script setup>
import { icons } from '../data/icons.js'

defineProps({ name: { type: String, required: true } })
</script>

<template>
  <svg class="ic" viewBox="0 0 24 24" aria-hidden="true" v-html="icons[name] || ''"></svg>
</template>
