<script>
import Icon from './reusable/Icon.vue';
export default {
  components: { Icon },
  props: { theme: { type: String, required: true } },
  emits: ['theme-changed'],
};
</script>
<template>
  <button type="button" @click="$emit('theme-changed', theme === 'light' ? 'dark' : 'light')"
    :aria-label="theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'"
    class="text-ternary-dark dark:text-ternary-light">
    <Icon :name="theme === 'light' ? 'moon' : 'sun'" class="w-5 h-5" />
  </button>
</template>
