<script setup>
import { computed } from 'vue'
import { currentUser } from '../../store/auth.js'
import DashboardUser from '../user/DashboardUser.vue'
import DashboardAdmin from '../admin/DashboardAdmin.vue'
import DashboardOperator from '../operator/DashboardOperator.vue'

// Satu alamat (#/dashboard), tiga tampilan berbeda sesuai peran
const tampilan = computed(() => ({ user: DashboardUser, admin: DashboardAdmin, operator: DashboardOperator })[currentUser.value?.role])
</script>

<template>
  <component :is="tampilan" v-if="tampilan" />
</template>
