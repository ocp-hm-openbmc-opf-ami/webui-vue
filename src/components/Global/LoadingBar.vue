<template>
  <transition name="fade">
    <div v-if="!isLoadingComplete" class="loading-bar-container">
      <div class="loading-content">
        <span class="loading-spinner"></span>
        <span class="loading-label">Processing</span>
        <!-- <span class="loading-percentage">{{ loadingIndicatorValue }}%</span> -->
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  data() {
    return {
      loadingIndicatorValue: 0,
      isLoadingComplete: false,
      loadingIntervalId: null,
      timeoutId: null,
    };
  },
  created() {
    this.$emit('load', this.isLoadingComplete);
    this.setProcessingState(!this.isLoadingComplete);
    this.$root.$on('loader-start', () => {
      this.startLoadingInterval();
    });
    this.$root.$on('loader-end', () => {
      this.endLoadingInterval();
    });
    this.$root.$on('loader-hide', () => {
      this.hideLoadingBar();
    });
  },
  methods: {
    setProcessingState(isProcessingActive) {
      this.$store.commit('global/setProcessingActive', isProcessingActive);
    },
    startLoadingInterval() {
      this.clearLoadingInterval();
      this.clearTimeout();
      this.loadingIndicatorValue = 0;
      this.isLoadingComplete = false;
      this.setProcessingState(true);
      this.$emit('load', this.isLoadingComplete);
      this.loadingIntervalId = setInterval(() => {
        this.loadingIndicatorValue += 1;
        if (this.loadingIndicatorValue > 100) this.clearLoadingInterval();
      }, 100);
    },
    endLoadingInterval() {
      this.clearLoadingInterval();
      this.clearTimeout();
      this.loadingIndicatorValue = 100;
      this.timeoutId = setTimeout(() => {
        // Let animation complete before hiding
        // the loading bar
        this.isLoadingComplete = true;
        this.setProcessingState(false);
        this.$emit('load', this.isLoadingComplete);
      }, 1000);
    },
    hideLoadingBar() {
      this.clearLoadingInterval();
      this.clearTimeout();
      this.loadingIndicatorValue = 0;
      this.isLoadingComplete = true;
      this.setProcessingState(false);
      this.$emit('load', this.isLoadingComplete);
    },
    clearLoadingInterval() {
      if (this.loadingIntervalId) clearInterval(this.loadingIntervalId);
      this.loadingIntervalId = null;
    },
    clearTimeout() {
      if (this.timeoutId) clearTimeout(this.timeoutId);
      this.timeoutId = null;
    },
  },
};
</script>

<style lang="scss" scoped>
.loading-bar-container {
  position: fixed;
  top: 70px;
  right: 20px;
  z-index: 9999;
  background: rgba(
    247,
    248,
    250,
    0.98
  ); // Using overview background color with high opacity
  backdrop-filter: blur(8px);
  border-radius: 20px;
  padding: 8px 12px;
  box-shadow: 0 4px 20px rgba(65, 111, 137, 0.15); // Using overview shadow color
  border: 1px solid rgba(65, 111, 137, 0.2); // Using primary color for border
  min-width: 140px;
  max-width: 220px;
  animation: slideInRight 0.3s ease-out;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.loading-content {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: center;
}

.loading-label {
  font-size: 17px;
  font-weight: 700;
  color: #466d89; // Using overview primary color
  white-space: nowrap;
  display: flex;
  align-items: center;
}

.loading-spinner {
  width: 12px;
  height: 12px;
  border: 2px solid rgba(65, 111, 137, 0.25);
  border-top-color: #466d89; // Using overview primary color
  border-radius: 50%;
  flex-shrink: 0;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.loading-percentage {
  font-size: 11px;
  font-weight: 700;
  color: #466d89; // Using overview primary color
  white-space: nowrap;
  background: linear-gradient(
    135deg,
    #466d89,
    #3b5d6b
  ); // Using overview gradient colors
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

// Fade transitions
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

// Dark mode support
@media (prefers-color-scheme: dark) {
  .loading-bar-container {
    background: rgba(59, 93, 107, 0.98); // Using overview secondary color
    border: 1px solid rgba(65, 111, 137, 0.3); // Using overview primary color for border
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  }

  .loading-spinner {
    border-color: #bfcad6; // Using overview divider color
    border-top-color: #eaf2fa; // Using overview description text color
  }

  .loading-label {
    color: #eaf2fa; // Using overview description text color
  }

  .loading-percentage {
    color: #eaf2fa; // Using overview description text color
  }
}

// Responsive design for smaller screens
@media (max-width: 768px) {
  .loading-bar-container {
    top: 150px;
    right: 10px;
    padding: 6px 10px;
    min-width: 100px;
    max-width: 160px;
  }

  .loading-label {
    font-size: 10px;
  }

  .loading-spinner {
    width: 10px;
    height: 10px;
  }

  .loading-percentage {
    font-size: 10px;
  }
}
</style>
