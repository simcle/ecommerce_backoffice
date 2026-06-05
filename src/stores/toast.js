import { defineStore } from "pinia";

export const useToastStore = defineStore("toast", {
  state: () => ({
    toasts: []
  }),

  actions: {
    showToast(message, type = "success", timeout = 3000) {
      const id = Date.now();

      this.toasts.push({
        id,
        message,
        type
      });

      setTimeout(() => {
        this.removeToast(id);
      }, timeout);
    },

    removeToast(id) {
      this.toasts = this.toasts.filter(t => t.id !== id);
    }
  }
});