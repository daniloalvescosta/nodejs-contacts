<template>
  <div>
    <router-link
      to="/"
      class="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-6 font-medium transition"
    >
      <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Back to contacts
    </router-link>

    <div v-if="loading" class="flex justify-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
    </div>

    <div v-else-if="contact" class="bg-white rounded-2xl shadow-md overflow-hidden max-w-2xl mx-auto">
      <div class="bg-gradient-to-br from-indigo-500 to-indigo-700 px-8 py-12 flex justify-center">
        <img
          :src="`/uploads/${contact.picture}`"
          :alt="contact.name"
          class="w-40 h-40 rounded-full object-cover ring-4 ring-white/80 shadow-xl"
        />
      </div>

      <div class="p-8">
        <h1 class="text-2xl font-bold text-slate-800 text-center mb-8">{{ contact.name }}</h1>

        <div class="space-y-4">
          <div class="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
            <div class="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center shrink-0">
              <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
              </svg>
            </div>
            <div>
              <p class="text-xs text-slate-500 uppercase tracking-wider font-medium">ID</p>
              <p class="text-slate-800 font-semibold">{{ contact.id }}</p>
            </div>
          </div>

          <div class="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
            <div class="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center shrink-0">
              <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <p class="text-xs text-slate-500 uppercase tracking-wider font-medium">Contact</p>
              <p class="text-slate-800 font-semibold">{{ contact.contact }}</p>
            </div>
          </div>

          <div class="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
            <div class="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center shrink-0">
              <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p class="text-xs text-slate-500 uppercase tracking-wider font-medium">Email</p>
              <p class="text-slate-800 font-semibold">{{ contact.email }}</p>
            </div>
          </div>
        </div>

        <div v-if="isAuthenticated()" class="flex justify-center gap-4 mt-8 pt-6 border-t border-slate-100">
          <router-link
            :to="`/edit/${contact.id}`"
            class="inline-flex items-center gap-2 bg-amber-500 text-white px-6 py-2.5 rounded-lg hover:bg-amber-600 transition font-medium shadow-sm"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit
          </router-link>
          <button
            @click="showDelete = true"
            class="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-2.5 rounded-lg hover:bg-red-700 transition font-medium shadow-sm"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete
          </button>
        </div>
      </div>
    </div>

    <DeleteModal
      v-if="showDelete && contact"
      :contact="contact"
      @confirm="deleteContact"
      @cancel="showDelete = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/services/api';
import { isAuthenticated } from '@/composables/useAuth';
import DeleteModal from '@/components/DeleteModal.vue';

const route = useRoute();
const router = useRouter();

const contact = ref(null);
const loading = ref(true);
const showDelete = ref(false);

async function fetchContact() {
  try {
    const { data } = await api.get(`/contacts/${route.params.id}`);
    contact.value = data;
  } catch {
    router.push('/');
  } finally {
    loading.value = false;
  }
}

async function deleteContact() {
  await api.delete(`/contacts/${contact.value.id}`);
  router.push('/');
}

onMounted(fetchContact);
</script>
