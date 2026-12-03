# Chrome Control for LearnHarness

![Chrome Control for LearnHarness featuring a marble browser form and a pointer clicking its button](assets/chrome-control-cover.jpg)

**English** · [Русский](README.ru.md)

Give your LearnHarness tutor a Chrome window it can use during teaching and practice sessions. Ask it to open a page, read visible text, click a button, or fill in a field.

**[Download v1.0.1 for Windows](https://github.com/pluxury-mp4/learnharness-chrome-control/releases/tag/v1.0.1)** · [Join the LearnHarness discussion](https://github.com/amosblomqvist/learnharness/discussions/1100)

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

1. Download [`chrome-control-1.0.1.zip`](https://github.com/pluxury-mp4/learnharness-chrome-control/releases/download/v1.0.1/chrome-control-1.0.1.zip) and extract it.
2. Open **Settings → Community plugins** in LearnHarness. Copy the extracted `chrome-control` folder into the plugin directory shown there. The manifest should be at `chrome-control/dist/manifest.json` inside that directory.
3. Click **Refresh plugins** and enable **Chrome Control**.

## Try it in a lesson

Start a teaching or practice session and send this message.

> Use Chrome Control to open https://example.com, tell me the main heading you see, and close Chrome.

Chrome runs in the background with a separate temporary profile for each chat. Your regular tabs and signed-in sessions stay in your personal Chrome profile.

### What it looks like

![LearnHarness teaching chat with Chrome Control tool calls and the result of filling and submitting a test form](assets/learnharness-demo.png)

In this test, the agent entered `LearnHarness`, clicked **Apply**, read the generated token, and closed Chrome.

## Compatibility and feedback

> [!NOTE]
> **v1.0.1 is a pre-release.** A live LearnHarness 0.7.0 teaching chat on Windows successfully opened a test page, filled in a field, clicked a button, read back the generated result, and closed Chrome. Other operating systems, custom installation paths, and newer LearnHarness versions remain untested.

Share how you use the plugin in [LearnHarness Show and tell](https://github.com/amosblomqvist/learnharness/discussions/1100). For a bug report, include your LearnHarness and Chrome versions and the steps to reproduce it. [Report an issue](https://github.com/pluxury-mp4/learnharness-chrome-control/issues)

## License

[AGPL-3.0-only](LICENSE)
