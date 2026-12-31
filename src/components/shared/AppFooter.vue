<script>
import Icon from '../reusable/Icon.vue';
import FooterCopyright from './FooterCopyright.vue';
import { socialLinks } from '../../data/socialLinks';
export default { components: { Icon, FooterCopyright }, data: () => ({ socials: socialLinks }) };
</script>
<template>
  <footer class="container mx-auto">
    <div class="pt-20 pb-8 mt-20 border-t-2 border-primary-light dark:border-secondary-dark">
      <div class="flex flex-col justify-center items-center mb-12 sm:mb-20">
        <h2 class="font-general-semibold text-3xl sm:text-4xl text-primary-dark dark:text-primary-light mb-5">Follow me</h2>
        <ul class="flex gap-4 sm:gap-8">
          <li v-for="social in socials" :key="social.id">
            <a :href="social.url" :aria-label="social.name" target="_blank" rel="noopener noreferrer" class="block text-gray-500 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 rounded-lg bg-gray-50 dark:bg-ternary-dark hover:bg-gray-100 shadow-sm p-4 duration-300">
              <Icon :name="social.icon" class="w-5 sm:w-8 h-5 sm:h-8" />
            </a>
          </li>
        </ul>
      </div>
      <FooterCopyright />
    </div>
  </footer>
</template>
