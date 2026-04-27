import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue')
  },
  {
    path: '/doctor/list',
    name: 'DoctorList',
    component: () => import('../views/DoctorList.vue')
  },
  {
    path: '/doctor/detail/:id',
    name: 'DoctorDetail',
    component: () => import('../views/DoctorDetail.vue')
  },
  {
    path: '/appointment/list',
    name: 'AppointmentList',
    component: () => import('../views/AppointmentList.vue')
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../views/Admin.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.path === '/login' || to.path === '/register' || to.path === '/' || to.path === '/doctor/list' || to.path.includes('/doctor/detail')) {
    next()
  } else {
    if (token) {
      next()
    } else {
      next('/login')
    }
  }
})

export default router