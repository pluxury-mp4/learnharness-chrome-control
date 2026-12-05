export function activate(ctx) {
  const russian = navigator.language.toLowerCase().startsWith("ru");
  const text = (en, ru) => russian ? ru : en;

  ctx.registerSettings((container, signal) => {
    const fields = document.createElement("div");
    const check = document.createElement("div");
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    const loading = text("Loading settings…", "Загрузка настроек…");
    status.textContent = loading;
    check.style.marginTop = "1rem";
    container.append(fields, check, status);

    let settings;
    let rows;
    const options = { signal };
    const row = (key, props) => ({
      ...props,
      key,
      value: settings[key],
      async onChange(value) {
        const saved = await ctx.call("set-setting", { key, value });
        settings = { ...settings, [key]: saved[key] };
        if (!signal.aborted) rows.update(schema());
      },
    });
    const schema = () => ({ rows: [
      row("browsing", {
        type: "dropdown",
        label: text("When to use Chrome", "Когда преподавателю пользоваться Chrome"),
        description: text("Guides the tutor from its next turn.", "Применяется со следующего ответа преподавателя."),
        options: [
          { value: "proactive", label: text("At the tutor’s initiative", "По инициативе преподавателя") },
          { value: "on-request", label: text("Only when I ask", "Только по моей просьбе") },
        ],
      }),
      row("showChrome", {
        type: "toggle",
        label: text("Show Chrome window", "Показывать окно Chrome"),
        description: text("Applies the next time Chrome opens for a chat.", "Применяется при следующем запуске Chrome для чата."),
      }),
      row("searchEngine", {
        type: "dropdown",
        label: text("Preferred search engine", "Предпочитаемый поисковик"),
        options: [
          { value: "duckduckgo", label: "DuckDuckGo" },
          { value: "google", label: "Google" },
          { value: "bing", label: "Bing" },
          { value: "wikipedia", label: text("Search Wikipedia", "Поиск по Википедии") },
        ],
      }),
    ] });

    let checking = false;
    const button = ctx.ui.mountButton(check, {
      label: text("Check Chrome", "Проверить Chrome"),
      variant: "outline",
      async onClick() {
        if (checking) return;
        checking = true;
        button.update({ disabled: true });
        status.textContent = text("Checking Chrome…", "Проверяем Chrome…");
        try {
          const { version } = await ctx.call("check-chrome");
          if (!signal.aborted) status.textContent = text("Chrome is working", "Chrome работает") + " · " + version;
        } catch (error) {
          if (!signal.aborted) status.textContent = text("Chrome check failed. ", "Проверка Chrome не прошла. ") + error.message;
        } finally {
          checking = false;
          if (!signal.aborted) button.update({ disabled: false });
        }
      },
    }, options);

    void ctx.call("get-settings").then(value => {
      if (signal.aborted) return;
      settings = value;
      rows = ctx.ui.mountSettingsRows(fields, schema(), options);
      if (status.textContent === loading) status.textContent = "";
    }).catch(error => {
      if (!signal.aborted && !checking) status.textContent = error.message;
    });

    return () => {
      rows?.dispose();
      button.dispose();
      fields.remove();
      check.remove();
      status.remove();
    };
  });
}
