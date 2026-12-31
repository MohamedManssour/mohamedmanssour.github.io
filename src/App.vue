<script>
import AppHeader from './components/shared/AppHeader';
import AppFooter from './components/shared/AppFooter';
import Icon from './components/reusable/Icon.vue';
export default {
  components: { AppHeader, AppFooter, Icon },
  data: () => ({ appTheme: 'light' }),
  created() {
    try { this.appTheme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'; } catch { /* Use light mode if storage is unavailable. */ }
    this.applyTheme();
  },
  methods: {
    handleThemeChange(theme) {
      this.appTheme = theme;
      try { localStorage.setItem('theme', theme); } catch { /* The current theme still works without persistence. */ }
      this.applyTheme();
    },
    applyTheme() { document.documentElement.classList.toggle('dark', this.appTheme === 'dark'); },
  },
};
</script>
<template>
  <div class="pt-0.5">
    <a href="#main-content" class="skip-link">Skip to content</a>
    <AppHeader :theme="appTheme" @theme-changed="handleThemeChange" />
    <main id="main-content" tabindex="-1"><router-view :theme="appTheme" /></main>
    <back-to-top visibleoffset="500" right="30px" bottom="20px" class="shadow-lg" aria-label="Back to top"><Icon name="chevron-up" class="w-6 h-6" /></back-to-top>
    <AppFooter />
  </div>
</template>
<style>
#app { font-family: 'GeneralSans-Regular', Arial, sans-serif; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-align: center; }
.vue-back-to-top { @apply p-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full; line-height: 1; }
</style>
