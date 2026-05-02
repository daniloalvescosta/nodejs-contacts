<template>
  <nav class="bg-white shadow-sm sticky top-0 z-40 border-b border-slate-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <router-link to="/" class="flex items-center gap-2.5">
          <div class="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <span class="text-xl font-bold text-slate-800">Contacts</span>
        </router-link>

        <div class="flex items-center gap-4">
          <template v-if="isAuthenticated()">
            <div class="flex items-center gap-2 text-sm text-slate-600">
              <div class="w-7 h-7 bg-indigo-100 rounded-full flex items-center justify-center">
                <span class="text-xs font-bold text-indigo-600 uppercase">
                  {{ state.user?.username?.charAt(0) }}
                </span>
              </div>
              <span class="hidden sm:inline font-medium">{{ state.user?.username }}</span>
            </div>
            <button
              @click="handleLogout"
              class="text-sm text-slate-500 hover:text-slate-800 font-medium transition px-3 py-1.5 rounded-lg hover:bg-slate-100"
            >
              Logout
            </button>
          </template>
          <router-link
            v-else
            to="/login"
            class="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition font-medium shadow-sm"
          >
            Sign in
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useAuth } from '@/composables/useAuth';

const router = useRouter();
const { state, isAuthenticated, logout } = useAuth();

function handleLogout() {
  logout();
  router.push('/');
}
</script>
