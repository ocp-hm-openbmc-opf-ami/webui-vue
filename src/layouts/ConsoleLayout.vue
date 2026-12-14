<template>
  <div :class="{ 'console-window': isKvmConsole }">
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'Console',
  computed: {
    isKvmConsole() {
      return ['/console/kvm', '/console/kvm1'].includes(this.$route.path);
    },
  },
};
</script>

<style lang="scss" scoped>
.console-window {
  position: fixed;
  inset: 0;
  overflow: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}
</style>
