# 新项目模式选择

## 触发条件

当前项目根目录不存在 `.agent/engineering-mode.yaml` 时，视为尚未完成项目模式选择。

在首次工程任务中，Agent 可以先做理解任务所需的只读检查，并结合项目情况推荐一个模式；开始修改代码、配置或文档前，必须让用户选定项目默认模式。

如果用户明确指定“本项目默认模式”或等价表达，直接采用并保存该选择。仅指定当前任务模式时，当前任务使用该模式，项目默认值仍按本节询问。

## 选择问题

仅在首次工程任务需要选择时，展示一次单选菜单，标题为「选择项目默认工程模式」。明确仅本次使用时，标题改为「选择本次工程模式（仅本会话）」。用一句话说明推荐理由，把推荐项排在首位并标注「推荐」。显示中文说明，内部值固定为：

- `quick`：适合局部、低风险、容易回滚的变更；执行针对性检查。
- `standard`：适合常规功能和缺陷修复；检查现状、制定简短方案、实施并运行相关验证。
- `rigorous`：适合跨模块、高影响或难以回滚的变更；补充影响分析、分阶段验证和独立审查。

### 交互入口

只调用当前会话确实提供的工具。按以下顺序选一个入口，等待用户点击或按键确认；有交互界面时不要发文字列表要求打字。

1. **Kettu**：有 `render_ui` 时先按宿主要求读取 `read_kettu_guide(topic="genui")`。用下面的阻塞卡，按实际推荐调整顺序、标记和理由。`waiting` 时只传原 `id` 续等；只接受 `status=submitted` 且 `action` 是三个模式值之一。一次点击就提交。
2. **其他交互界面**：按下表选择当前宿主的单选工具，传入一个问题、三个选项。根据返回的原始选项映射到模式值，不按位置推断。

| 宿主 | 工具与参数 |
|---|---|
| Pi | `choose_engineering_mode`：`recommended` 为推荐模式，`reason` 为简短理由，明确仅本次时传 `sessionOnly: true`。读取 `details.mode` 或工具明确返回的用户选择。 |
| Codex | `request_user_input`（可能在 `message_user` 下），`questions` 仅一项，`id: engineering_mode`，三个 `options`。 |
| Claude Code | `AskUserQuestion`，`questions` 中一项，`multiSelect: false`。 |
| Antigravity | `ask_question`，`questions` 中一项，`is_multi_select: false`。 |
| Gemini CLI | `ask_user`，`type: choice`，单选。 |
| DeepSeek Harness | `ask_user_question`，`multi_select: false`。 |
| Copilot CLI | `ask_user`，传入 `choices`，支持时关闭自由输入。 |
| OMP | `ask`，传入单选 `options`。 |

Kettu 卡示例（常规功能）：

```json
{
  "title": "选择项目默认工程模式",
  "mode": "spec",
  "interaction": "blocking",
  "spec": {
    "subtitle": "推荐标准：适合日常功能开发。选中后保存到当前项目。",
    "body": [
      {"type":"button","behavior":"submit","variant":"primary","actionId":"standard","label":"标准 standard（推荐）· 计划与验证"},
      {"type":"button","behavior":"submit","variant":"subtle","actionId":"quick","label":"快速 quick · 局部修改与针对性检查"},
      {"type":"button","behavior":"submit","variant":"subtle","actionId":"rigorous","label":"严谨 rigorous · 分阶段验证与独立审查"}
    ]
  }
}
```

仅本会话时同时改写副标题，说明选择只在本会话有效。工具缺失或明确返回 `unavailable` 时，先找宿主其他可用的单选控件。若仍无控件，且处于本地 Mac 的交互式桌面会话，可使用已安装的系统选择器：

```sh
/usr/bin/osascript "$HOME/.local/share/engineering-modes/adapters/select-mode.applescript" standard project
```

将第一项参数替换为推荐模式，第二项用 `project` 或 `session`。只接受成功返回的模式值。远程或无人值守任务跳过系统选择器；没有可交互的入口时暂停并说明原因。

取消、关闭、跳过、超时、空值或无效结果均暂停初始化，不再弹第二个菜单，不写入推荐值，不开始工程修改。模式只决定工作深度与验证要求，不改变工具权限或审批边界。

## 保存选择

菜单只返回选择。用户确认项目默认值后，Agent 重新检查当前项目根目录。若等待期间已有配置，读取并沿用它；若与本次选择冲突，说明差异并暂停，不覆盖。否则按宿主写入流程在项目根目录创建 `.agent/` 目录（若目录尚不存在），再新建 `.agent/engineering-mode.yaml`：

```yaml
version: 1
default_mode: standard
selected_by: user
```

将 `default_mode` 替换为用户选择的模式。可参考 `protocol/project-mode.example.yaml`。该配置提交在项目中，供该项目后续 Agent 会话读取。不同项目分别保存各自的选择。

若用户明确要求本次不写项目配置，则只在当前会话的当前项目使用所选模式；本会话内沿用该选择，下次新会话仍需选择。

## 后续任务

- 新任务默认使用项目配置中的 `default_mode`。
- 用户在某个任务中指定其他模式时，仅覆盖当前任务，不改项目默认值。
- 用户明确要求更改项目默认值时，更新配置。
- 任务信号触发更高强度模式时，说明原因并按执行合同增加工作深度；项目默认值保持不变。
