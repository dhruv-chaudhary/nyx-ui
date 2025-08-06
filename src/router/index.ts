import { createRouter, createWebHistory } from "vue-router";
import home from "@/pages/home.vue";
import runs from "@/pages/run.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: home,
    },
    {
      path: "/bots/:botId/runs/:runId",
      component: runs,
    },
  ],
});

export default router;
