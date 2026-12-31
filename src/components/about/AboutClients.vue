<script>
export default {
  data: () => ({ tools: [
    { name: 'Java', context: 'Coursework', img: require('@/assets/images/brands/Java_programming_language_logo.png') },
    { name: 'SQL', context: 'Coursework & projects', img: require('@/assets/images/brands/SQL.png') },
    { name: 'JavaScript', context: 'Web projects', img: require('@/assets/images/brands/Javascript.png') },
    { name: 'Vue', context: 'This portfolio', img: require('@/assets/images/brands/Vue.png') },
    { name: 'HTML', context: 'Web projects', img: require('@/assets/images/brands/HTML.png') },
    { name: 'CSS', context: 'Web projects', img: require('@/assets/images/brands/CSS.png') },
    { name: 'PowerShell', context: 'AccessLab & diagnostics' },
    { name: 'React & TypeScript', context: 'SupportDesk' },
  ] }),
};
</script>
<template>
  <section class="mt-10 sm:mt-20">
    <h2 class="font-general-medium text-2xl sm:text-3xl text-primary-dark dark:text-primary-light">Tools I’m learning and using</h2>
    <p class="font-general-regular mt-3 text-gray-600 dark:text-gray-300">Through coursework, personal projects and practice.</p>
    <div class="grid grid-cols-2 sm:grid-cols-4 mt-10 gap-4 sm:gap-6">
      <div v-for="tool in tools" :key="tool.name" class="border border-ternary-light dark:border-ternary-dark shadow-sm rounded-lg p-5">
        <div class="h-24 flex items-center justify-center mb-4">
          <img v-if="tool.img" :src="tool.img" alt="" loading="lazy" class="max-h-24 max-w-full object-contain rounded-md bg-white p-2" />
          <span v-else class="font-general-semibold text-lg text-indigo-600 dark:text-indigo-300">{{ tool.name }}</span>
        </div>
        <h3 class="font-general-medium text-primary-dark dark:text-primary-light">{{ tool.name }}</h3>
        <p class="font-general-regular text-sm text-gray-600 dark:text-gray-300 mt-2">{{ tool.context }}</p>
      </div>
    </div>
  </section>
</template>
