# Engineering Modes

跨 Agent 的工程执行协议。它统一任务模式、选择原则、工作流阶段和交付证据；每个 Agent 保留自己的工具、权限、审批和扩展机制。

## 快速使用

在支持 Agent Skills 的工具中调用 `engineering-mode`，或直接对 Agent 说：

```text
使用 standard 模式修复登录超时问题。先检查相关实现和测试，再修改并运行针对性验证。
```

首次工程任务会显示快速、标准、严谨三个选项。Pi 终端用 ↑ / ↓ 选择、回车确认、Esc 取消；Kettu 有交互卡时点击即可。选择后按项目保存，其他 Agent 进入同一项目时沿用该配置。任务风险要求更高工作强度时，Agent 会说明理由并增加验证。模式选择不会扩大工具权限。

## 执行模式

| 模式 | 用途 | 必需行为 |
|---|---|---|
| `quick` | 局部、低风险、容易回滚的修改 | 确认目标与范围；做针对性修改；运行直接相关的检查；检查最终 diff |
| `standard` | 常规功能、缺陷修复和中等范围重构 | 检查现状；形成简短方案；实施；运行相关验证；审查 diff 并总结证据 |
| `rigorous` | 跨模块、数据迁移、公共接口变化或高影响改动 | 先分析影响和失败路径；明确验收与回滚考虑；分阶段实施；运行完整相关验证；进行独立审查或说明独立审查不可用 |

`auto` 是模式选择方式，不是执行模式。任务类型由 Workflow 表达，例如实现、排错和只读审查。

## 文件入口

- [`AGENTS.md`](AGENTS.md)：各 Agent 的共享项目入口和模式选择约定
- [`protocol/modes.yaml`](protocol/modes.yaml)：模式定义、触发信号与最低检查
- [`protocol/project-onboarding.md`](protocol/project-onboarding.md)：新项目首次选择与保存默认模式
- [`protocol/project-mode.example.yaml`](protocol/project-mode.example.yaml)：项目默认模式配置样例
- [`protocol/contract.md`](protocol/contract.md)：选择、权限边界、完成状态和证据规则
- [`workflows/`](workflows/)：实现、排错和审查流程
- [`roles/`](roles/)：可由单 Agent 承担或委派给专门 Agent 的职责
- [`.agents/skills/engineering-mode/SKILL.md`](.agents/skills/engineering-mode/SKILL.md)：按需加载的共享 Skill 入口
- [`adapters/`](adapters/)：平台接入说明

## 如何接入

仓库内的 `AGENTS.md` 和 `.agents/skills/engineering-mode/` 可作为项目级共享入口。若工具没有自动发现入口，按 `adapters/` 中的说明在该工具的项目规则里引用 `AGENTS.md`。

本仓库作为协议源独立维护。接入另一个项目时，把 `AGENTS.md`、`CLAUDE.md`、`.agents/skills/`、`.claude/skills/`、`protocol/`、`workflows/` 和 `roles/` 放到目标项目根目录，这样各入口中的相对路径保持有效。以本仓库作为规范源同步更新这些文件，避免规则漂移。

全局安装需要按各工具支持的目录分别安装入口和 Skill；本仓库的 `adapters/README.md` 提供加载检查步骤。

## 交付报告格式

每个任务完成时用简短格式报告：

```text
模式：standard（用户指定 / 自动推荐，原因……）
结果：完成了什么
验证：检查名称及通过/失败/跳过/阻塞
证据：关键文件、命令结果或审查发现
下一步：仍需处理的动作；没有则写“无”
```

## 新项目初始化

首次在项目中使用时，Agent 会检查根目录的 `.agent/engineering-mode.yaml`。配置不存在时，Agent 会让你选项目默认模式，并在你选择后保存；后续任务沿用这个选择。单次任务可以指定其他模式，项目默认值只在你明确要求更改时更新。若你在首次使用时明确指定“本项目默认模式”，Agent 会直接保存该选择。
