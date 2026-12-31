# Agent 适配

## 共享核心

优先让各工具读取同一份 `AGENTS.md` 和 `.agents/skills/engineering-mode/SKILL.md`。Agent Skills 使用共享的 `SKILL.md` 目录格式，Antigravity 官方文档明确支持工作区 `.agents/skills/`；Codex、Claude Code、Pi 的发现位置和加载时机以各自版本的配置为准。共享文件兼容表示可读取，不表示工具行为完全相同。

每个使用本协议的项目在根目录保存 `.agent/engineering-mode.yaml`。配置缺失时，首次工程任务应先让用户选择项目默认模式，选择后再写入配置；项目存在配置后沿用该值。首次选择和保存格式见 `../protocol/project-onboarding.md`。

## 工具映射

| 工具 | 项目入口 | Skill 入口 | 适配状态与注意 |
|---|---|---|---|
| Codex | 根目录 `AGENTS.md` | `.agents/skills/engineering-mode/` | 本仓库提供项目入口；审批、沙箱和命令访问仍由 Codex 自身配置控制 |
| Claude Code | 根目录 `CLAUDE.md` 导入 `AGENTS.md` | `.claude/skills/engineering-mode/` 转发至共享 Skill | 本仓库含原生项目入口和 Skill 转发文件；Claude 专属权限和 Hook 保留在其配置中 |
| Antigravity | 通过 Antigravity 识别的 Workspace 规则入口加载 `AGENTS.md` | `.agents/skills/engineering-mode/` | 需确认当前 Workspace 设置已加载规则和 Skill；文件存在本身不代表自动加载 |
| Pi | 通过当前 Pi 版本支持的项目指令入口加载 `AGENTS.md` | `.agents/skills/engineering-mode/` 或其当前版本支持的 Skill 目录 | 先在 Pi 当前版本确认 Skill 已发现；未发现时显式读取共享 Skill |

各工具的项目入口样例和接入提示见 `codex/`、`claude-code/`、`antigravity/`、`pi/`。这里的“项目入口”表示配置或说明路径，不代表四个平台已完成实机发现测试。

## 语义降级

宿主没有独立子 Agent、Hook 或某项检查时：

1. 在可行时由主 Agent 顺序承担对应角色。
2. 将不能执行的必需检查标成 `blocked`，并报告原因。
3. 不声称独立审查、自动拦截或权限隔离已经发生。
4. 不自行安装扩展、改变全局设置或改写宿主权限来模拟协议。

## 加载检查

- **Codex**：在此目录打开任务，确认项目指令包含 `AGENTS.md`；显式调用 `engineering-mode` 可检查 Skill 是否可发现。
- **Claude Code**：从此目录启动 Claude Code，确认根 `CLAUDE.md` 已加载，并显式调用 `/engineering-mode` 检查原生 Skill 发现。
- **Antigravity**：在其识别的 Workspace 中打开此目录，检查 Workspace 规则和 Skills 列表；若未出现，使用其当前版本支持的规则入口显式引用共享文件。
- **Pi**：在此目录启动 Pi，检查当前版本的 Skills 列表；若 Skill 未出现，显式要求读取 `AGENTS.md` 和共享 `SKILL.md`。

具体检查界面和命令以各工具当前版本为准。通过项目指令加载状态、技能列表或显式调用结果确认接入。

## 本机全局部署

全局协议库位于 `~/.local/share/engineering-modes/`。下表列出本机规则与菜单入口；Kettu 提供 `render_ui` 时优先采用[三按钮选择卡](../protocol/project-onboarding.md)。原生工具仅在宿主提供时调用。

| Agent | 全局指令入口 | Skill 位置（目录下的 `engineering-mode/SKILL.md`） | 原生交互 |
|---|---|---|---|
| Pi | `~/.pi/agent/AGENTS.md` | `~/.pi/agent/skills/` | [Pi 单选扩展](pi/README.md) |
| Codex | `~/.codex/AGENTS.md` | `~/.agents/skills/` | `request_user_input` |
| Claude Code | `~/.claude/CLAUDE.md` | `~/.claude/skills/` | `AskUserQuestion` |
| Antigravity | `~/.gemini/AGENTS.md` | `~/.gemini/config/skills/` | `ask_question` |
| Gemini CLI | `~/.gemini/GEMINI.md` | `~/.agents/skills/` | `ask_user` |
| DeepSeek Harness | `~/.dsh/AGENTS.md` | `~/.agents/skills/` | `ask_user_question` |
| Copilot CLI | `~/.copilot/copilot-instructions.md` | `~/.copilot/skills/` | `ask_user` |
| OMP | `~/.omp/agent/AGENTS.md` | `~/.omp/agent/skills/` | `ask` |

同步时将 [系统选择器](select-mode.applescript) 放在全局协议库的 `adapters/` 下。它只在本地 Mac 交互会话没有单选控件时使用。Pi 扩展和系统选择器均独立于源码目录。

入口要求 Agent 读取当前项目 `.agent/engineering-mode.yaml`；没有项目选择文件时，按安装协议先让用户选模式，并把选择保存为项目默认值。协议目录和各 Skill 副本以本仓库为源同步。修改全局指令或 Skill 后，重启对应 Agent 会话或使用其重新加载功能，再查看该 Agent 的指令上下文或 Skills 列表确认加载。
