# Pi 交互式工程模式

将 [engineering-mode.ts](engineering-mode.ts) 复制到 `~/.pi/agent/extensions/engineering-mode.ts`，在 Pi 终端运行 `/reload` 或新开会话。Pi 使用自带的 `typebox` 与 `@earendil-works/pi-ai`。全局入口和 Skill 路径见 [适配表](../README.md)。

首次工程任务由 Skill 判断项目根目录和推荐模式，调用 `choose_engineering_mode`。扩展通过 `ctx.ui.select` 展示一个菜单：↑ / ↓ 选择，回车确认，Esc 取消。支持选择对话框的 RPC 客户端也可处理该请求。Kettu 提供 `render_ui` 时优先使用会话内的三个按钮。

工具只返回结果；Agent 根据 [初始化协议](../../protocol/project-onboarding.md) 保存项目选择。已有配置、已明确指定项目默认值或已选仅本会话时跳过菜单。取消返回 `cancelled`，无界面返回 `unavailable`。重新加载扩展不会主动弹窗。
