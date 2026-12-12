<script setup>
import { toast } from '../store/toast.js'
</script>

<template>
  <transition name="fade">
    <div v-if="toast.show" class="toast" :class="toast.type" role="status">{{ toast.text }}</div>
  </transition>
</template>
