# Codex Pets

[简体中文](README.md) · English

Bring Codex pets into chat to show task progress through animation and speech bubbles.

![Nastya beside the composer](https://raw.githubusercontent.com/iBobby-DSH-Plugins/dsh-codex-pet/main/docs/images/nastya.webp)

DSH 0.4.0-rc.1 verified by source review, automated checks and isolated Web loading. Desktop testing on this version is pending.

## Install and use

Clone this repository, select the subdirectory below in the Desktop plugin manager and restart DSH. Avoid installing the upstream version alongside it.

```sh
git clone https://github.com/iBobby-DSH-Plugins/dsh-codex-pet.git
```

`dsh-codex-pet/packages/dsh-codex-pet`

Choose or import a pet in Plugins → My plugins → Codex Pets → Settings. Drag it to reposition it. Pets hide when the window is narrower than 768 CSS pixels.

Local pets load from `~/.codex/pets` by default. You can disable this in settings. **Periodic summaries are off by default.** Enabling them sends excerpts to the selected model and consumes tokens. Switching conversations clears the old journal before loading the new one.

[Settings and behavior](https://github.com/iBobby-DSH-Plugins/dsh-codex-pet/blob/main/docs/runtime.md) · [Export a pet](https://github.com/iBobby-DSH-Plugins/dsh-codex-pet/blob/main/docs/exporter.en.md)

## Sources and licensing

[Signalight/codex-to-dsh-pet](https://github.com/Signalight/codex-to-dsh-pet) · Code uses [MIT](LICENSE). The Nastya demo atlas uses [CC BY-NC 4.0](https://github.com/iBobby-DSH-Plugins/dsh-codex-pet/blob/main/LEGAL.md), requiring attribution and noncommercial use.
