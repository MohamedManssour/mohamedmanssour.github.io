<script>
import Icon from '../reusable/Icon.vue';
import ProjectSingle from './ProjectSingle.vue';
import projects from '../../data/projects';
export default {
  components: { Icon, ProjectSingle },
  props: { headingTag: { type: String, default: 'h2' } },
  data: () => ({ projects, selectedCategory: '', searchProject: '' }),
  computed: {
    categories() { return [...new Set(this.projects.map(project => project.category))]; },
    filteredProjects() {
      const query = this.searchProject.trim().toLowerCase();
      return this.projects.filter(project =>
        (!this.selectedCategory || project.category === this.selectedCategory) &&
        `${project.title} ${project.subtitle} ${project.summary}`.toLowerCase().includes(query)
      );
    },
  },
};
</script>
<template>
  <section class="pt-10 sm:pt-14" aria-labelledby="projects-heading">
    <component :is="headingTag" id="projects-heading" class="font-general-semibold text-3xl sm:text-5xl mb-4 text-ternary-dark dark:text-ternary-light">Projects Portfolio</component>
    <p class="font-general-regular text-lg sm:text-xl text-secondary-dark dark:text-ternary-light max-w-2xl mx-auto leading-relaxed">Two personal learning projects focused on support workflows, equipment tracking and account access.</p>
    <div class="mt-10 flex flex-col sm:flex-row justify-between border-b border-primary-light dark:border-secondary-dark pb-3 gap-3">
      <div class="flex items-center gap-2">
        <Icon name="search" class="hidden sm:block w-10 h-10 p-2.5 bg-primary-light dark:bg-ternary-dark text-ternary-dark dark:text-ternary-light rounded-xl" />
        <input v-model="searchProject" id="project-search" type="search" placeholder="Search projects" aria-label="Search projects"
          class="w-full sm:w-auto font-general-medium px-4 py-2 border-gray-200 dark:border-secondary-dark rounded-lg bg-secondary-light dark:bg-ternary-dark text-primary-dark dark:text-ternary-light" />
      </div>
      <select v-model="selectedCategory" aria-label="Filter projects by category" class="font-general-medium px-4 py-2 border-gray-200 dark:border-secondary-dark rounded-lg bg-secondary-light dark:bg-ternary-dark text-primary-dark dark:text-ternary-light">
        <option value="">All projects</option>
        <option v-for="category in categories" :key="category">{{ category }}</option>
      </select>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 mt-6 gap-8 sm:gap-10">
      <ProjectSingle v-for="project in filteredProjects" :key="project.id" :project="project" />
    </div>
    <p v-if="!filteredProjects.length" role="status" class="font-general-regular py-12 text-ternary-dark dark:text-ternary-light">No projects match. Try another search or choose All projects.</p>
  </section>
</template>
