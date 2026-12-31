import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import projects from '../data/projects';
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home, meta: { title: 'IT Support Portfolio' } },
    { path: '/about', component: () => import('../views/About.vue'), meta: { title: 'About Me' } },
    { path: '/projects', component: () => import('../views/Projects.vue'), meta: { title: 'Projects' } },
    { path: '/projects/single-project', redirect: '/projects' },
    { path: '/projects/:slug', component: () => import('../views/SingleProject.vue'), props: true,
      beforeEnter: to => projects.some(project => project.id === to.params.slug) || '/projects' },
    { path: '/contact', component: () => import('../views/Contact.vue'), meta: { title: 'Contact' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, savedPosition) { return savedPosition || { top: 0 }; },
});
router.afterEach(to => {
  const project = projects.find(project => project.id === to.params.slug);
  document.title = `${project ? project.title : to.meta.title || 'Portfolio'} | Mohamed Manssour`;
});
export default router;
