<script>
import ProjectsGrid from '../components/projects/ProjectsGrid.vue';

export default {
	name: 'Projects',
	components: {
		ProjectsGrid,
	},
};
</script>

<template>
	<div class="container mx-auto">
		<ProjectsGrid heading-tag="h1" />
	</div>
</template>

<style scoped></style>
