<script setup>
import Icon from './Icon.vue'

defineProps({ title: { type: String, required: true } })
defineEmits(['close'])
</script>

<template>
  <div class="modal-back" @click.self="$emit('close')">
    <div class="modal" role="dialog" aria-modal="true" :aria-label="title">
      <div class="modal-head">
        <h3>{{ title }}</h3>
        <button class="icon-btn" @click="$emit('close')" aria-label="Tutup"><Icon name="close" /></button>
      </div>
      <div class="modal-body"><slot /></div>
    </div>
  </div>
</template>
