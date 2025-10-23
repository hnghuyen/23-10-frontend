import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    name: 'Login',
    component: () => import('../views/Login.vue'),
  },
  {
    path: '/signup',
    name: 'Signup',
    component: () => import('../views/Signup.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue'),
  },
  {
    path: '/admin/home',
    name: 'Home',
    component: () => import('../views/Home.vue'),
  },
  {
    path: '/admin/listUser',
    name: 'ListUser',
    component: () => import('../views/ListUser.vue'),
  },
  {
    path: '/admin/addUser',
    name: 'AddUser',
    component: () => import('../views/AddUser.vue'),
  },
  {
    path: '/admin/dataSeg',
    name: 'DataSeg',
    component: () => import('../views/DataSeg.vue'),
  },
  {
    path: '/admin/listData',
    name: 'ListData',
    component: () => import('../views/ListData.vue'),
  },
  {
    path: '/admin/stats/register',
    name: 'StatsHSRegister',
    component: () => import('../views/StatsHSRegister.vue'),
  },
  {
    path: '/admin/stats/datuvan',
    name: 'StatsHSDaTuVan',
    component: () => import('../views/StatsHSDaTuVan.vue'),
  },
  {
    path: '/admin/stats/truong',
    name: 'StatsTheoTruong',
    component: () => import('../views/StatsTheoTruong.vue'),
  },
  {
    path: '/admin/stats/trangthai',
    name: 'StatsTrangThaiTuVan',
    component: () => import('../views/StatsTrangThaiTuVan.vue'),
  },
  {
    path: '/admin/stats/canbo',
    name: 'StatsTheoCanBo',
    component: () => import('../views/StatsTheoCanBo.vue'),
  },
  {
    path: '/admin/listHoSo',
    name: 'ListHoSo',
    component: () => import('../views/ListHoSo.vue'),
  },

  {
    path: '/cbts/home',
    name: 'CB_Home',
    component: () => import('../views/CB_Home.vue'),
  },
  {
    path: '/cbts/listData',
    name: 'CB_ListData',
    component: () => import('../views/CB_ListData.vue'),
  },
  {
    path: '/cbts/stats',
    name: 'CB_Stats',
    component: () => import('../views/CB_Stats.vue'),
  },
  {
    path: '/cbts/HoSo',
    name: 'CB_ListHoSo',
    component: () => import('../views/CB_ListHoSo.vue'),
  },
  {
    path: '/cbts/liehe/:lan',
    name: 'CB_ListLienHe',
    component: () => import('../views/CB_ListLienHe.vue'),
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const publicPages = ['Login', 'Signup'];
  const authRequired = !publicPages.includes(to.name);
  const isLoggedIn = localStorage.getItem('role');

  if (authRequired && !isLoggedIn) {
    // ❌ Nếu chưa đăng nhập → quay lại trang Login
    return next({ name: 'Login' });
  }

  // ✅ Nếu đã đăng nhập mà cố vào trang Login → chuyển hướng về trang phù hợp
  if ((to.name === 'Login' || to.name === 'Signup') && isLoggedIn) {
    const role = localStorage.getItem('role');
    if (role === 'Admin') return next({ path: '/admin/home' });
    if (role === 'CanBoTuyenSinh') return next({ path: '/cbts/home' });
  }

  next();
});

export default router;
