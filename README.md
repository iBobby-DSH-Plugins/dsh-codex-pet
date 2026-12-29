# Codex 桌宠

简体中文 · [English](https://github.com/iBobby-DSH-Plugins/dsh-codex-pet/blob/main/README.en.md)

把 Codex 桌宠放进会话，用动作和气泡显示任务进度。

![Nastya 停在输入框右侧](https://raw.githubusercontent.com/iBobby-DSH-Plugins/dsh-codex-pet/main/docs/images/nastya.webp)

已验证 DSH 0.4.0-rc.1 的源码、自动化检查及隔离 Web 加载，尚未在该版 Desktop 实测。

## 安装与使用

克隆本仓库，在 Desktop 插件管理器中选择下方子目录，重启 DSH。请勿同时安装上游版。

```sh
git clone https://github.com/iBobby-DSH-Plugins/dsh-codex-pet.git
```

`dsh-codex-pet/packages/dsh-codex-pet`

在「插件 → 我的 → Codex 桌宠 → 设置」选择或导入宠物，拖动它调整位置。窗口宽度低于 768 像素时自动隐藏。

默认读取 `~/.codex/pets`，可在设置中关闭。**定期总结默认关闭**，开启后会向所选模型发送部分会话内容并产生用量。切换会话时，桌宠会先清空上一会话的日记，再加载当前记录。

[设置与行为](https://github.com/iBobby-DSH-Plugins/dsh-codex-pet/blob/main/docs/runtime.md) · [单宠导出](https://github.com/iBobby-DSH-Plugins/dsh-codex-pet/blob/main/docs/exporter.md)

## 来源与许可

[Signalight/codex-to-dsh-pet](https://github.com/Signalight/codex-to-dsh-pet) · 代码采用 [MIT](LICENSE)。示例桌宠 Nastya 图集采用 [CC BY-NC 4.0](https://github.com/iBobby-DSH-Plugins/dsh-codex-pet/blob/main/LEGAL.md)，使用须署名且限非商业用途。
