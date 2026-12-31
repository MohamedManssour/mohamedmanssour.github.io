<script>
import AppBanner from '@/components/shared/AppBanner';
import ProjectsGrid from '../components/projects/ProjectsGrid.vue';
export default {
  components: { AppBanner, ProjectsGrid },
  props: { theme: { type: String, default: 'light' } },
};
</script>
<template>
  <div class="container mx-auto">
    <AppBanner :theme="theme" class="mb-5 sm:mb-8" />
    <ProjectsGrid />
    <div class="mt-10 sm:mt-20 flex justify-center">
      <router-link to="/about" class="font-general-medium px-6 py-3 rounded-lg shadow-lg hover:shadow-xl bg-indigo-500 hover:bg-indigo-600 text-white text-lg sm:text-xl duration-300">More about me</router-link>
    </div>
  </div>
</template>
