import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import ClientsView from '../views/ClientsView.vue';
import CreativeView from '../views/CreativeView.vue';
import ProjectDetailView from '../views/ProjectDetailView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/clients',
      name: 'clients',
      component: ClientsView
    },
    {
      path: '/clients/:slug',
      name: 'client-detail',
      component: ProjectDetailView,
      props: (route) => ({ type: 'clients', slug: route.params.slug })
    },
    {
      path: '/creative',
      name: 'creative',
      component: CreativeView
    },
    {
      path: '/creative/:slug',
      name: 'creative-detail',
      component: ProjectDetailView,
      props: (route) => ({ type: 'creative', slug: route.params.slug })
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    if (to.hash) {
      return new Promise((resolve) => {
        const startedAt = performance.now();
        function tryScroll() {
          const el = document.querySelector(to.hash);
          if (el) {
            resolve({ el: to.hash, behavior: 'smooth' });
            return;
          }
          if (performance.now() - startedAt < 500) {
            requestAnimationFrame(tryScroll);
          } else {
            resolve({ top: 0 });
          }
        }
        requestAnimationFrame(tryScroll);
      });
    }
    return { top: 0 };
  }
});

export default router;
