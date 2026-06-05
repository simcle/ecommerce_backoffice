<template>
  <div class="fixed top-10 left-1/2 -translate-x-1/2 z-50 space-y-3 w-96">
    <transition-group name="toast" tag="div">
      <div
        v-for="toast in toastStore.toasts"
        :key="toast.id"
        class="flex items-start space-x-3 p-3 rounded shadow-lg text-white mt-1"
        :class="{
          'bg-green-600': toast.type === 'success',
          'bg-red-600': toast.type === 'error',
          'bg-blue-600': toast.type === 'info',
          'bg-yellow-600': toast.type === 'warning'
        }"
      >
        <!-- Icon -->
        <div class="text-xl leading-none">
          <i class="ph ph-check-circle" v-if="toast.type === 'success'"></i>
          <i class="ph ph-x-circle" v-if="toast.type === 'error'"></i>
          <i class="ph ph-info" v-if="toast.type === 'info'"></i>
          <i class="ph ph-warning" v-if="toast.type === 'warning'"></i>
        </div>

        <div class="flex-1 text-sm">
          {{ toast.message }}
        </div>

        <!-- Close BTN -->
        <button
          @click="toastStore.removeToast(toast.id)"
          class="text-white hover:text-gray-200"
        >
          <i class="ph ph-x"></i>
        </button>
      </div>
    </transition-group>
  </div>
</template>

<script setup>
import { useToastStore } from '../stores/toast';
const toastStore = useToastStore();
</script>

<style>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from {
  opacity: 0;
  transform: translateY(-50px);
}
.toast-leave-to {
  opacity: 0;
  transform: translateY(-50px);
}
</style>