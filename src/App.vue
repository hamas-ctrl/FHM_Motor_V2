<script setup>
import { computed } from 'vue'
import { route } from './router.js'
import PublicLayout from './components/PublicLayout.vue'
import AuthLayout from './components/AuthLayout.vue'
import DashLayout from './components/DashLayout.vue'
import Toast from './components/Toast.vue'

const layouts = { public: PublicLayout, auth: AuthLayout, dash: DashLayout }
const Layout = computed(() => layouts[route.meta.layout] || PublicLayout)
</script>

<template>
  <component :is="Layout">
    <component :is="route.component" :key="route.path" />
  </component>
  <Toast />
</template>
