import { createRouter, createWebHistory } from 'vue-router';
import { isAuthenticated } from '@/composables/useAuth';
import ContactList from '@/views/ContactList.vue';
import ContactDetails from '@/views/ContactDetails.vue';
import ContactForm from '@/views/ContactForm.vue';
import LoginView from '@/views/LoginView.vue';

const routes = [
  { path: '/', name: 'home', component: ContactList },
  { path: '/detail/:id', name: 'detail', component: ContactDetails },
  { path: '/add', name: 'add', component: ContactForm, meta: { requiresAuth: true } },
  { path: '/edit/:id', name: 'edit', component: ContactForm, meta: { requiresAuth: true } },
  { path: '/login', name: 'login', component: LoginView }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, _from, next) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    next({ name: 'login', query: { redirect: to.fullPath } });
  } else {
    next();
  }
});

export default router;
