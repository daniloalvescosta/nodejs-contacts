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

    <div class="bg-white rounded-2xl shadow-md max-w-2xl mx-auto p-8">
      <h1 class="text-2xl font-bold text-slate-800 mb-6">
        {{ isEditing ? 'Edit Contact' : 'New Contact' }}
      </h1>

      <form @submit.prevent="handleSubmit" class="space-y-5">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1.5">Name</label>
          <input
            v-model="form.name"
            type="text"
            :class="['w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition', errors.name ? 'border-red-400 bg-red-50' : 'border-slate-300']"
            placeholder="Full name (min. 5 characters)"
          />
          <p v-if="errors.name" class="text-red-500 text-sm mt-1.5">{{ errors.name }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1.5">Contact</label>
          <input
            v-model="form.contact"
            type="text"
            maxlength="9"
            :class="['w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition', errors.contact ? 'border-red-400 bg-red-50' : 'border-slate-300']"
            placeholder="9-digit number"
          />
          <p v-if="errors.contact" class="text-red-500 text-sm mt-1.5">{{ errors.contact }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
          <input
            v-model="form.email"
            type="email"
            :class="['w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition', errors.email ? 'border-red-400 bg-red-50' : 'border-slate-300']"
            placeholder="email@example.com"
          />
          <p v-if="errors.email" class="text-red-500 text-sm mt-1.5">{{ errors.email }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1.5">Picture</label>
          <div class="flex items-center gap-5">
            <div
              v-if="preview || (isEditing && form.currentPicture)"
              class="shrink-0"
            >
              <img
                :src="preview || `/uploads/${form.currentPicture}`"
                class="w-20 h-20 rounded-full object-cover ring-2 ring-slate-200"
                alt="Preview"
              />
            </div>
            <div
              v-else
              class="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center shrink-0"
            >
              <svg class="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="flex-1">
              <input
                type="file"
                accept="image/*"
                @change="handleFileChange"
                class="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100 file:cursor-pointer cursor-pointer"
              />
              <p class="text-xs text-slate-400 mt-1">JPG, PNG, GIF or WebP. Max 5MB.</p>
            </div>
          </div>
          <p v-if="errors.picture" class="text-red-500 text-sm mt-1.5">{{ errors.picture }}</p>
        </div>

        <div class="flex justify-end gap-3 pt-4 border-t border-slate-100">
          <router-link
            to="/"
            class="px-6 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition font-medium"
          >
            Cancel
          </router-link>
          <button
            type="submit"
            :disabled="submitting"
            class="px-6 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ submitting ? 'Saving...' : (isEditing ? 'Update' : 'Create') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/services/api';

const route = useRoute();
const router = useRouter();
const isEditing = computed(() => !!route.params.id);

const form = reactive({
  name: '',
  contact: '',
  email: '',
  currentPicture: null
});

const file = ref(null);
const preview = ref(null);
const errors = reactive({});
const submitting = ref(false);

function clearErrors() {
  Object.keys(errors).forEach(key => delete errors[key]);
}

function validate() {
  clearErrors();

  if (!form.name || form.name.length < 5) {
    errors.name = 'Name must be at least 5 characters';
  }

  if (!form.contact || !/^\d{9}$/.test(form.contact)) {
    errors.contact = 'Contact must be exactly 9 digits';
  }

  if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!isEditing.value && !file.value) {
    errors.picture = 'Picture is required';
  }

  return Object.keys(errors).length === 0;
}

function handleFileChange(event) {
  const selected = event.target.files[0];
  if (selected) {
    file.value = selected;
    preview.value = URL.createObjectURL(selected);
  }
}

async function handleSubmit() {
  if (!validate()) return;

  submitting.value = true;

  const formData = new FormData();
  formData.append('name', form.name);
  formData.append('contact', form.contact);
  formData.append('email', form.email);

  if (file.value) {
    formData.append('picture', file.value);
  }

  try {
    if (isEditing.value) {
      await api.put(`/contacts/${route.params.id}`, formData);
    } else {
      await api.post('/contacts', formData);
    }
    router.push('/');
  } catch (error) {
    if (error.response?.data?.errors) {
      Object.assign(errors, error.response.data.errors);
    }
  } finally {
    submitting.value = false;
  }
}

onMounted(async () => {
  if (isEditing.value) {
    try {
      const { data } = await api.get(`/contacts/${route.params.id}`);
      form.name = data.name;
      form.contact = data.contact;
      form.email = data.email;
      form.currentPicture = data.picture;
    } catch {
      router.push('/');
    }
  }
});
</script>
