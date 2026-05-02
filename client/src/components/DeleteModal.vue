<template>
  <teleport to="body">
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        class="absolute inset-0 bg-black/50 backdrop-blur-sm"
        @click="$emit('cancel')"
      ></div>
      <div class="relative bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full animate-in">
        <div class="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <svg class="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-slate-800 text-center mb-2">Delete Contact</h3>
        <p class="text-slate-600 text-center mb-8">
          Are you sure you want to delete
          <span class="font-semibold text-slate-800">{{ contact.name }}</span>?
          This action cannot be undone.
        </p>
        <div class="flex gap-3">
          <button
            @click="$emit('cancel')"
            class="flex-1 px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition font-medium"
          >
            Cancel
          </button>
          <button
            @click="$emit('confirm')"
            class="flex-1 px-5 py-2.5 rounded-lg bg-red-600 text-white hover:bg-red-700 transition font-medium"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
defineProps({
  contact: { type: Object, required: true }
});

defineEmits(['confirm', 'cancel']);
</script>

<style scoped>
.animate-in {
  animation: scale-in 0.15s ease-out;
}

@keyframes scale-in {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
