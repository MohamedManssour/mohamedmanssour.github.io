<script>
import projects from '../data/projects';
export default {
  props: { slug: { type: String, required: true } },
  computed: {
    project() { return projects.find(project => project.id === this.slug); },
    otherProject() { return projects.find(project => project.id !== this.slug); },
  },
};
</script>
<template>
  <article v-if="project" class="container mx-auto mt-10 sm:mt-20 text-left font-general-regular text-ternary-dark dark:text-ternary-light">
    <router-link to="/projects" class="text-indigo-600 dark:text-indigo-300 hover:underline">&larr; All projects</router-link>
    <h1 class="font-general-semibold text-4xl sm:text-5xl mt-8 mb-3">{{ project.title }}</h1>
    <p class="font-general-medium text-xl sm:text-2xl">{{ project.subtitle }}</p>
    <p class="mt-4 text-gray-600 dark:text-gray-300">Personal IT learning project &middot; December 2026</p>
    <p class="text-lg leading-relaxed mt-6 max-w-3xl">{{ project.summary }}</p>
    <a :href="project.repository" target="_blank" rel="noopener noreferrer" class="inline-block mt-7 px-6 py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-general-medium">View code and setup on GitHub &nearr;</a>
    <div class="block sm:flex gap-10 mt-14">
      <aside class="w-full sm:w-1/3">
        <h2 class="font-general-medium text-2xl mb-3">Objective</h2>
        <p class="leading-relaxed">{{ project.objective }}</p>
        <h2 class="font-general-medium text-2xl mt-8 mb-3">Tools &amp; technologies</h2>
        <ul class="flex flex-wrap gap-2"><li v-for="tool in project.technologies" :key="tool" class="bg-primary-light dark:bg-secondary-dark rounded-md px-3 py-2 text-sm">{{ tool }}</li></ul>
      </aside>
      <div class="w-full sm:w-2/3 mt-10 sm:mt-0">
        <h2 class="font-general-medium text-2xl mb-6">What the project does</h2>
        <section v-for="feature in project.features" :key="feature.title" class="mb-6">
          <h3 class="font-general-semibold text-lg mb-2">{{ feature.title }}</h3>
          <p class="text-lg leading-relaxed">{{ feature.text }}</p>
        </section>
        <h2 class="font-general-medium text-2xl mt-8 mb-3">What I’m learning</h2>
        <p class="text-lg leading-relaxed">{{ project.learning }}</p>
      </div>
    </div>
    <section class="mt-12 p-6 rounded-xl bg-primary-light dark:bg-secondary-dark border border-indigo-100 dark:border-ternary-dark">
      <h2 class="font-general-semibold text-lg mb-2">Lab scope</h2><p class="leading-relaxed">{{ project.scope }}</p>
    </section>
    <section class="mt-14">
      <h2 class="font-general-medium text-2xl mb-6">Project screenshots</h2>
      <div class="grid gap-10" :class="project.images.length > 1 ? 'md:grid-cols-2' : 'max-w-4xl mx-auto'">
        <figure v-for="picture in project.images" :key="picture.src">
          <a :href="picture.src" target="_blank" rel="noopener noreferrer" :aria-label="`Open full-size screenshot: ${picture.caption}`">
            <img :src="picture.src" :alt="picture.caption" loading="lazy" class="w-full rounded-xl border border-primary-light dark:border-secondary-dark shadow-sm" />
          </a>
          <figcaption class="text-sm mt-3 text-gray-600 dark:text-gray-300">{{ picture.caption }} Open the image to view it full size.</figcaption>
        </figure>
      </div>
    </section>
    <div class="mt-14 border-t border-primary-light dark:border-secondary-dark pt-8">
      <router-link :to="`/projects/${otherProject.id}`" class="font-general-medium text-lg text-indigo-600 dark:text-indigo-300 hover:underline">Explore {{ otherProject.title }} &rarr;</router-link>
    </div>
  </article>
</template>
