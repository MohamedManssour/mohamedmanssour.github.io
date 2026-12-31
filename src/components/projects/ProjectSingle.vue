<script>
export default { props: { project: { type: Object, required: true } } };
</script>
<template>
  <router-link :to="`/projects/${project.id}`" :aria-label="`View ${project.title} project`"
    class="overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow bg-secondary-light dark:bg-ternary-dark">
    <img :src="project.img" :alt="project.imageAlt" loading="lazy"
      class="w-full aspect-[16/10] object-cover object-top border-b border-primary-light dark:border-secondary-dark" />
    <div class="text-center px-6 py-7">
      <h3 class="font-general-semibold text-2xl text-ternary-dark dark:text-ternary-light mb-2">{{ project.title }}</h3>
      <p class="font-general-medium text-lg text-ternary-dark dark:text-ternary-light">{{ project.subtitle }}</p>
      <p class="font-general-regular text-gray-600 dark:text-gray-300 mt-3 leading-relaxed">{{ project.summary }}</p>
      <span class="inline-block font-general-medium text-indigo-600 dark:text-indigo-300 mt-5">View project &rarr;</span>
    </div>
  </router-link>
</template>
