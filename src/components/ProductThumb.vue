<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'
import { urlGambar } from '../utils.js'

const props = defineProps({ produk: { type: Object, required: true } })
const src = computed(() => (props.produk.gambar?.startsWith('data:') ? props.produk.gambar : urlGambar(props.produk.gambar)))
</script>

<template>
  <div class="thumb">
    <img v-if="produk.gambar" :src="src" :alt="produk.nama" loading="lazy" />
    <Icon v-else name="oli" />
  </div>
</template>
