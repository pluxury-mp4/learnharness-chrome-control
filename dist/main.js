export function activate(ctx) {
  ctx.registerSettings((container, signal) => {
    let settings;
    const systemLanguage = navigator.language.toLowerCase().split("-")[0];
    const text = (en, ru) => {
      const language = settings?.language;
      return (language === "en" || language === "ru" ? language : systemLanguage) === "ru" ? ru : en;
    };
    const fields = document.createElement("div");
    const check = document.createElement("div");
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    const loading = text("Loading settings…", "Загрузка настроек…");
    status.textContent = loading;
    check.style.marginTop = "1rem";
    container.append(fields, check, status);

    let rows;
    let diagnostic = () => "";
    const options = { signal };
    const row = (key, props) => ({
      ...props,
      key,
      value: settings[key],
      async onChange(value) {
        const saved = await ctx.call("set-setting", { key, value });
        settings = { ...settings, [key]: saved[key] };
        if (signal.aborted) return;
        rows.update(schema());
        if (key === "language") {
          button.update({ label: text("Check Chrome", "Проверить Chrome") });
          status.textContent = diagnostic();
        }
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
      row("language", {
        type: "dropdown",
        label: text("Interface language", "Язык интерфейса"),
        options: [
          { value: "auto", label: text("System language", "Язык системы") },
          { value: "en", label: "English" },
          { value: "ru", label: "Русский" },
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
        diagnostic = () => text("Checking Chrome…", "Проверяем Chrome…");
        status.textContent = diagnostic();
        try {
          const { version } = await ctx.call("check-chrome");
          diagnostic = () => text("Chrome is working", "Chrome работает") + " · " + version;
        } catch (error) {
          diagnostic = () => text("Chrome check failed. ", "Проверка Chrome не прошла. ") + error.message;
        } finally {
          checking = false;
          if (!signal.aborted) {
            status.textContent = diagnostic();
            button.update({ disabled: false });
          }
        }
      },
    }, options);

    void ctx.call("get-settings").then(value => {
      if (signal.aborted) return;
      settings = value;
      rows = ctx.ui.mountSettingsRows(fields, schema(), options);
      button.update({ label: text("Check Chrome", "Проверить Chrome") });
      status.textContent = diagnostic();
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
