# Chrome Control for LearnHarness

![Chrome Control for LearnHarness featuring a marble browser form and a pointer clicking its button](assets/chrome-control-cover.jpg)

**English** · [Русский](README.ru.md)

Give your LearnHarness tutor a Chrome window it can use during teaching and practice sessions. Ask it to open a page, read visible text, click a button, or fill in a field.

**[Download v1.2.1 for Windows](https://github.com/pluxury-mp4/learnharness-chrome-control/releases/tag/v1.2.1)** · [Join the LearnHarness discussion](https://github.com/amosblomqvist/learnharness/discussions/1100)

## How it works

```mermaid
sequenceDiagram
    participant Lesson as LearnHarness chat
    participant Plugin as Chrome Control
    participant Browser as Chrome
    Lesson->>Plugin: Request an action
    Plugin->>Browser: Open, read, click, or fill
    Browser-->>Plugin: Page state
    Plugin-->>Lesson: Result
```

## Install

**Requirements:** Windows, Google Chrome, and a standard desktop installation of LearnHarness 0.7.0. The plugin uses the Puppeteer package bundled with LearnHarness.

1. Download [`chrome-control-1.2.1.zip`](https://github.com/pluxury-mp4/learnharness-chrome-control/releases/download/v1.2.1/chrome-control-1.2.1.zip) and extract it.
2. Open **Settings → Community plugins** in LearnHarness. Copy the extracted `chrome-control` folder into the plugin directory shown there. The manifest should be at `chrome-control/dist/manifest.json` inside that directory.
3. Click **Refresh plugins** and enable **Chrome Control**.

## Try it in a lesson

Open **Chrome Control** under **Settings → Community plugins** to choose when the tutor should use Chrome, whether new browser sessions show a window, and which search engine to use by default. **Check Chrome** opens a self-contained test page in a temporary browser and reports the Chrome version.

**Interface language** follows the system by default. Select **English** or **Русский** to use that language for Chrome Control settings.

Start a teaching or practice session and send this message.

> Use Chrome Control to open https://example.com, tell me the main heading you see, and close Chrome.

By default, Chrome runs in the background with a separate temporary profile for each chat.

### Web research in v1.1.0

The tutor can search for sources when they help with a lesson. The `search` action supports DuckDuckGo, Google, Bing, and Wikipedia. The tutor can open result links, read the source pages, and cite them in its answer. Try asking for a CSS Grid practice plan based on official documentation and tutorials.

Browser search uses no API key. Search engines can show a human verification page or restrict automated traffic. The tutor can switch engines, search Wikipedia for references, or open a known public source.

### What it looks like

![LearnHarness teaching chat with Chrome Control tool calls and the result of filling and submitting a test form](assets/learnharness-demo.png)

In this test, the agent entered `LearnHarness`, clicked **Apply**, read the generated token, and closed Chrome.

## Compatibility and feedback

> [!NOTE]
> **v1.2.1 is a pre-release.** Settings, Chrome diagnostics, Wikipedia search, and form interaction were tested on Windows with LearnHarness 0.8.0.

Share how you use the plugin in [LearnHarness Show and tell](https://github.com/amosblomqvist/learnharness/discussions/1100). For a bug report, include your LearnHarness and Chrome versions and the steps to reproduce it. [Report an issue](https://github.com/pluxury-mp4/learnharness-chrome-control/issues)

## License

[AGPL-3.0-only](LICENSE)
