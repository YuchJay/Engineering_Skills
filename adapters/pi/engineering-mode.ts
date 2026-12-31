import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { StringEnum } from "@earendil-works/pi-ai";
import { Type } from "typebox";

const modes = ["quick", "standard", "rigorous"] as const;
const labels = {
  quick: "快速 quick · 局部小改，针对性检查",
  standard: "标准 standard · 日常开发，计划与验证",
  rigorous: "严谨 rigorous · 高影响改动，分阶段验证与独立审查",
};

// The agent resolves the project root and saves via its normal file tools.
// This tool only asks the human; the recommendation is never an answer.
export default function engineeringMode(pi: ExtensionAPI) {
  pi.registerTool({
    name: "choose_engineering_mode",
    label: "选择工程模式",
    description: "Ask the user to select an engineering mode. Returns their choice without writing files.",
    promptSnippet: "Show an interactive quick / standard / rigorous menu",
    promptGuidelines: [
      "For the first engineering task in a project without .agent/engineering-mode.yaml, use choose_engineering_mode before edits unless the user already specified a project default or session choice. In Kettu use its blocking render_ui card instead if available. Never ask twice or proceed on cancellation.",
    ],
    executionMode: "sequential",
    parameters: Type.Object({
      recommended: StringEnum(modes),
      reason: Type.String({ description: "推荐理由，简短中文，不含换行" }),
      sessionOnly: Type.Optional(Type.Boolean({ description: "仅当用户明确要求本次不保存时为 true" })),
    }),
    async execute(_id, { recommended, reason, sessionOnly }, signal, _update, ctx) {
      const cancelled = () => ({
        content: [{ type: "text" as const, text: "已取消。停止本次初始化，不再询问，不写配置或开始工程修改。" }],
        details: { status: "cancelled" },
      });
      if (signal?.aborted) return cancelled();
      if (!ctx.hasUI) {
        return {
          content: [{ type: "text", text: "当前 Pi 会话没有交互界面。按 project-onboarding.md 选择可用的宿主界面，否则暂停。" }],
          details: { status: "unavailable" },
        };
      }
      const order = [recommended, ...modes.filter(mode => mode !== recommended)];
      const options = order.map(mode => (mode === recommended ? "推荐 · " : "") + labels[mode]);
      const hint = reason.replace(/[\u0000-\u001f\u007f-\u009f]/g, " ").trim().slice(0, 42);
      const title = sessionOnly ? "选择本次工程模式（仅本会话）" : "选择项目默认工程模式（保存到当前项目）";
      const picked = await ctx.ui.select(`${title} · ${hint}`, options, {
        signal,
        ...(ctx.mode === "rpc" ? { timeout: 600_000 } : {}),
      });
      if (signal?.aborted || picked === undefined) return cancelled();
      const mode = order[options.indexOf(picked)];
      if (!mode) return cancelled();
      const action = sessionOnly ? "仅在本会话使用，不写配置。" : "按初始化协议复查项目配置后保存。";
      return {
        content: [{ type: "text", text: `用户已选择 ${mode}。${action}` }],
        details: { status: "selected", mode, sessionOnly: !!sessionOnly },
      };
    },
  });
}
