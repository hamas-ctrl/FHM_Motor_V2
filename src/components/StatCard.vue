<script setup>
import Icon from './Icon.vue'

defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  icon: { type: String, default: 'chart' },
  hint: { type: String, default: '' }
})
</script>

<template>
  <div class="stat">
    <div class="stat-ico"><Icon :name="icon" /></div>
    <div>
      <div class="stat-label">{{ label }}</div>
      <div class="stat-value">{{ value }}</div>
      <div class="stat-hint" v-if="hint">{{ hint }}</div>
    </div>
  </div>
</template>
