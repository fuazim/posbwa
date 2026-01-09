import { createRouter, createWebHistory } from 'vue-router'
const routes = [
  {
    path: '/',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { requireAuth: false },
  },
  {
    path: '/overview',
    name: 'Overview',
    component: () => import('../views/Overview.vue'),
    meta: { requireAuth: false },
  },
  {
    path: '/manage-products',
    name: 'Manage Products',
    component: () => import('../views/ManageProducts.vue'),
    meta: { requireAuth: false },
  },
  {
    path: '/add-products',
    name: 'Add Products',
    component: () => import('../views/AddProducts.vue'),
    meta: { requireAuth: false },
  },
  {
    path: '/edit-products',
    name: 'Edit Products',
    component: () => import('../views/EditProducts.vue'),
    meta: { requireAuth: false },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
