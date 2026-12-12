<script setup>
import { ref, computed } from 'vue'
import { route, logoutToLanding } from '../router.js'
import { currentUser, ROLE_LABEL } from '../store/auth.js'
import { cartCount } from '../store/cart.js'
import { menus, panelName } from '../data/menus.js'
import { urlGambar, inisial } from '../utils.js'
import Icon from './Icon.vue'

const logo = urlGambar('logo.jpeg')
const open = ref(false)
const role = computed(() => currentUser.value?.role || 'user')
const items = computed(() => menus[role.value] || [])
</script>

<template>
  <div class="dash" :class="'role-' + role" v-if="currentUser">
    <div class="side-back" v-if="open" @click="open = false"></div>
    <aside class="side" :class="{ open }">
      <a href="#/dashboard" class="brand side-brand" @click="open = false">
        <img :src="logo" alt="Logo FHM MOTOR" />
        <span>FHM <b>MOTOR</b></span>
      </a>
      <div class="panel-tag">{{ panelName[role] }}</div>
      <nav class="side-nav">
        <a v-for="m in items" :key="m.to" :href="'#' + m.to" class="side-link"
           :class="{ on: route.path === m.to }" @click="open = false">
          <Icon :name="m.icon" />
          <span>{{ m.label }}</span>
          <em class="side-badge" v-if="m.badge === 'cart' && cartCount">{{ cartCount }}</em>
        </a>
      </nav>
      <button class="side-link logout" @click="logoutToLanding">
        <Icon name="logout" /><span>Keluar</span>
      </button>
    </aside>

    <div class="dash-main">
      <header class="topbar">
        <button class="burger" @click="open = !open" aria-label="Buka menu"><Icon name="menu" /></button>
        <h1 class="top-title">{{ route.meta.title }}</h1>
        <div class="top-user">
          <div class="avatar">{{ inisial(currentUser.nama) }}</div>
          <div class="top-user-text">
            <strong>{{ currentUser.nama }}</strong>
            <span class="role-pill">{{ ROLE_LABEL[currentUser.role] }}</span>
          </div>
        </div>
      </header>
      <main class="dash-content"><slot /></main>
    </div>
  </div>
</template>
