import type { Router } from "vue-router";

export function setAuthGuard(router: Router) {
  router.beforeEach((to) => {
    const isAuthed = !!localStorage.getItem("token");
    if (to.meta.requiresAuth && !isAuthed) {
      return { name: "login", query: { redirect: to.fullPath } };
    }
    if (to.name === "login" && isAuthed) {
      return { name: "messenger" };
    }
  });
}
