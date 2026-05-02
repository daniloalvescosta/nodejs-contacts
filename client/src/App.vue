<template>
  <div class="min-h-screen bg-slate-50">
    <AppNavbar />
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import AppNavbar from '@/components/AppNavbar.vue';
</script>
