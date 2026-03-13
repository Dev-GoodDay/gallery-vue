import { createRouter, createWebHistory } from "vue-router";

const routeSettings = [
  {
    path: "/",
    name: "home",
    component: () => import("../views/HomePage.vue"),
  },
  {
    path: "/join",
    name: "join",
    component: () => import("../views/JoinPage.vue"),
  },
  {
    path: "/login",
    name: "login",
    component: () => import("../views/LoginPage.vue"),
  },
  {
    path: "/cart",
    name: "cart",
    component: () => import("../views/CartPage.vue"),
  },
  {
    path: "/order",
    name: "order",
    component: () => import("../views/OrderForm.vue"),
  },
  {
    path: "/orders",
    name: "orders",
    component: () => import("../views/OrdersList.vue"),
  },
  {
    path: "/orders/:id",
    name: "orderDetail",
    component: () => import("../views/OrderDetail.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routeSettings,
});

export default router;
