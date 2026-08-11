import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import LoginForm from "../LoginForm.vue";

describe("LoginForm", () => {
  function createWrapper() {
    return mount(LoginForm, {
      props: {
        login: "",
        password: "",
        errorText: "",
      },
    });
  }

  it("кнопка отправки disabled, пока поля пустые", () => {
    const wrapper = createWrapper();
    const button = wrapper.find('button[type="submit"]');
    expect(button.attributes("disabled")).toBeDefined();
  });

  it("кнопка становится активной при заполненных полях", async () => {
    const wrapper = mount(LoginForm, {
      props: { login: "user", password: "password", errorText: "" },
    });
    const button = wrapper.find('button[type="submit"]');
    expect(button.attributes("disabled")).toBeUndefined();
  });

  it('эмит "authorization" при отправке формы', async () => {
    const wrapper = mount(LoginForm, {
      props: { login: "user", password: "password", errorText: "" },
    });
    await wrapper.find("form").trigger("submit.prevent");
    expect(wrapper.emitted("authorization")).toHaveLength(1);
  });

  it("отображает текст ошибки, если он передан", () => {
    const wrapper = mount(LoginForm, {
      props: {
        login: "",
        password: "",
        errorText: "Неверный логин или пароль",
      },
    });
    expect(wrapper.text()).toContain("Неверный логин или пароль");
  });
});
