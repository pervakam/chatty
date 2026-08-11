import { createApp } from "vue";
import { createPinia } from "pinia";
import { setAuthGuard } from "@/router/guards";
import "./app/styles/main.css";
import App from "./App.vue";
import router from "./router";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
setAuthGuard(router);

app.mount("#app");
