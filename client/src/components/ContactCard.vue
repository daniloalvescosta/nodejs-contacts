<template>
  <div class="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 overflow-hidden group">
    <div class="p-6">
      <div class="flex justify-center mb-4">
        <img
          :src="`/uploads/${contact.picture}`"
          :alt="contact.name"
          class="w-24 h-24 rounded-full object-cover ring-4 ring-indigo-50 group-hover:ring-indigo-100 transition-all"
        />
      </div>
      <h3 class="text-lg font-semibold text-slate-800 text-center mb-3 truncate">
        {{ contact.name }}
      </h3>
      <div class="space-y-2">
        <div class="flex items-center gap-2.5 text-sm text-slate-600">
          <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span>{{ contact.contact }}</span>
        </div>
        <div class="flex items-center gap-2.5 text-sm text-slate-600">
          <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span class="truncate">{{ contact.email }}</span>
        </div>
      </div>
    </div>
    <div class="border-t border-slate-100 px-6 py-3 flex justify-between items-center bg-slate-50/50">
      <router-link
        :to="`/detail/${contact.id}`"
        class="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-medium text-sm transition"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        View
      </router-link>
      <div v-if="isAuthenticated()" class="flex items-center gap-3">
        <router-link
          :to="`/edit/${contact.id}`"
          class="inline-flex items-center gap-1 text-amber-600 hover:text-amber-800 font-medium text-sm transition"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Edit
        </router-link>
        <button
          @click="$emit('delete', contact)"
          class="inline-flex items-center gap-1 text-red-600 hover:text-red-800 font-medium text-sm transition"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Delete
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { isAuthenticated } from '@/composables/useAuth';

defineProps({
  contact: { type: Object, required: true }
});

defineEmits(['delete']);
</script>
