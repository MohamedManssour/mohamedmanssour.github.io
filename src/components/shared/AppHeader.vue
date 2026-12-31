<script>
import ThemeSwitcher from '../ThemeSwitcher';
import Icon from '../reusable/Icon.vue';
export default {
  components: { ThemeSwitcher, Icon },
  props: { theme: { type: String, required: true } },
  emits: ['theme-changed'],
  data: () => ({ isOpen: false }),
  watch: { '$route.path'() { this.isOpen = false; } },
};
</script>
<template>
  <header>
    <nav id="nav" aria-label="Main navigation" class="sm:container sm:mx-auto">
      <div class="max-w-screen-lg xl:max-w-screen-xl block sm:flex sm:justify-between sm:items-center my-6">
        <div class="flex justify-between items-center px-4 sm:px-0">
          <router-link to="/" aria-label="Mohamed Manssour home">
            <img :src="theme === 'light' ? require('@/assets/images/Manssour-logos_transparent.png') : require('@/assets/images/Manssour-logos_white.png')" class="w-36" alt="Manssour logo" width="144" height="144" />
          </router-link>
          <div class="flex sm:hidden gap-5 items-center">
            <ThemeSwitcher :theme="theme" @theme-changed="$emit('theme-changed', $event)" class="bg-ternary-light dark:bg-ternary-dark px-3 py-2 rounded-lg" />
            <button @click="isOpen = !isOpen" type="button" :aria-expanded="isOpen" aria-controls="navigation-links" aria-label="Toggle menu" class="text-secondary-dark dark:text-ternary-light p-2">
              <Icon :name="isOpen ? 'x' : 'menu'" class="w-7 h-7" />
            </button>
          </div>
        </div>
        <div id="navigation-links" :class="isOpen ? 'block' : 'hidden'" class="sm:flex gap-8 px-5 sm:px-0 py-5 sm:py-0 font-general-medium text-lg text-primary-dark dark:text-ternary-light text-left">
          <router-link to="/projects" class="nav-link">Projects</router-link>
          <router-link to="/about" class="nav-link">About Me</router-link>
          <router-link to="/contact" class="nav-link">Contact</router-link>
        </div>
        <div class="hidden sm:flex items-center gap-8">
          <router-link to="/contact" class="hidden md:block font-general-medium bg-indigo-500 hover:bg-indigo-600 text-white shadow-sm rounded-md px-5 py-2.5">Hire Me</router-link>
          <ThemeSwitcher :theme="theme" @theme-changed="$emit('theme-changed', $event)" class="bg-primary-light dark:bg-ternary-dark px-3 py-2 shadow-sm rounded-xl" />
        </div>
      </div>
    </nav>
  </header>
</template>
<style scoped>
.nav-link { @apply block py-2 hover:text-indigo-600 dark:hover:text-indigo-300; }
#nav .nav-link.router-link-exact-active { @apply text-indigo-700 dark:text-indigo-400; }
</style>
