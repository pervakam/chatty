import { createRouter, createWebHistory } from "vue-router";
import LoginPage from "@/pages/login/LoginPage.vue";
import MessengerPage from "@/pages/messenger/MessengerPage.vue";
import ChatWindow from "@/widgets/chat-window/ChatWindow.vue";

const routes = [
  {
    path: "/login",
    name: "login",
    component: LoginPage,
  },
  {
    path: "/",
    name: "messenger",
    component: MessengerPage,
    meta: { requiresAuth: true },
    children: [
      { path: "", name: "messenger-empty", component: ChatWindow },
      {
        path: "chats/:chatId",
        name: "chat",
        component: ChatWindow,
        props: true,
      },
    ],
  },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
