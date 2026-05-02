<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-3xl font-bold text-slate-800">Contacts</h1>
        <p class="text-slate-500 mt-1">{{ contacts.length }} contact{{ contacts.length !== 1 ? 's' : '' }}</p>
      </div>
      <router-link
        v-if="isAuthenticated()"
        to="/add"
        class="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition font-medium shadow-sm"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Add Contact
      </router-link>
    </div>

    <div v-if="loading" class="flex justify-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
    </div>

    <div v-else-if="contacts.length === 0" class="text-center py-20">
      <div class="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg class="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>
      <p class="text-slate-500 text-lg font-medium">No contacts yet</p>
      <p class="text-slate-400 mt-1">Get started by adding your first contact</p>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <ContactCard
        v-for="contact in contacts"
        :key="contact.id"
        :contact="contact"
        @delete="confirmDelete"
      />
    </div>

    <DeleteModal
      v-if="contactToDelete"
      :contact="contactToDelete"
      @confirm="deleteContact"
      @cancel="contactToDelete = null"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api';
import { isAuthenticated } from '@/composables/useAuth';
import ContactCard from '@/components/ContactCard.vue';
import DeleteModal from '@/components/DeleteModal.vue';

const contacts = ref([]);
const loading = ref(true);
const contactToDelete = ref(null);

async function fetchContacts() {
  try {
    const { data } = await api.get('/contacts');
    contacts.value = data;
  } finally {
    loading.value = false;
  }
}

function confirmDelete(contact) {
  contactToDelete.value = contact;
}

async function deleteContact() {
  await api.delete(`/contacts/${contactToDelete.value.id}`);
  contacts.value = contacts.value.filter(c => c.id !== contactToDelete.value.id);
  contactToDelete.value = null;
}

onMounted(fetchContacts);
</script>
