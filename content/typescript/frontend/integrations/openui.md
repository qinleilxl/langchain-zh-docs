---
title: "OpenUI"
titleZh: "OpenUI 集成"
source: "https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/openui"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# OpenUI 集成

> 使用 OpenUI 组件库和 openui-lang，生成完整、可交互的仪表盘和报表。

[OpenUI](https://github.com/thesysdev/openui) 是一个生成式界面（Generative UI）库。它让语言模型以 **openui-lang** 这一声明式格式产出完整、可交互的界面。智能体返回的不是聊天消息，而是一棵由卡片、图表、表格、标签页和表单组成的组件树，再由 `Renderer` 把它变成实际的 React 界面。

这种集成适合报表、仪表盘和数据探索工具等数据丰富的应用。模型既可以分析数据，也可以决定用什么界面来呈现结果。

## 工作原理 {#how-it-works}

1. **生成系统提示词（System prompt）。** 启动时调用一次 `openuiLibrary.prompt()`，生成完整的 openui-lang 参考资料，供模型编写合法的组件树。
2. **在首条消息注入提示词。** 新对话开始时，把这份系统提示词作为第一条系统消息发出。
3. **模型编写 openui-lang。** 模型返回类似 `root = Stack([header, kpis, chart])` 的程序。
4. **通过 `Renderer` 渲染。** 将文本和组件库传给 OpenUI 的 `Renderer`，由它解析并渲染组件树。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{
  init: {
    "fontFamily": "monospace",
    "flowchart": {
      "curve": "curve"
    }
  }
}%%
graph LR
  PROMPT["openuiLibrary.prompt()"]
  AGENT["createAgent()"]
  STREAM["useStream()"]
  RENDERER["Renderer"]

  PROMPT --"system message"--> AGENT
  AGENT --"openui-lang text"--> STREAM
  STREAM --"ai message content"--> RENDERER
```

## 安装 {#installation}

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install @langchain/react @openuidev/react-ui @openuidev/react-headless @openuidev/react-lang
```

> [!TIP]
>
> OpenUI 需要 React 19 或更新版本，以及 [`zustand`](https://www.npmjs.com/package/zustand)。前端代码只能在 React 中运行，后端的 LangGraph 智能体可以用 TypeScript 或 Python 编写。

## 导入组件样式 {#import-the-component-styles}

在 CSS 入口或根组件中导入 OpenUI 随附的样式：

```css theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
@import "@openuidev/react-ui/components.css";
@import "@openuidev/react-ui/styles/index.css";
```

## 生成系统提示词 {#generate-the-system-prompt}

OpenUI 提供 `openuiLibrary.prompt()`，可生成完整的 openui-lang 参考资料，包含所有组件的签名、语法规则、流式输出提示和示例。在模块加载时调用一次即可：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { openuiLibrary, openuiPromptOptions } from "@openuidev/react-ui/genui-lib";

// Generate the full openui-lang system prompt. Call this once at startup,
// not inside a component, to avoid recomputing it on every render.
const SYSTEM_PROMPT = openuiLibrary.prompt({
  ...openuiPromptOptions,
  preamble:
    "You are a report generator. When asked for a report, produce a detailed, " +
    "data-rich report using openui-lang: executive summary, KPI cards, charts, " +
    "tables, and multiple sections. Your ENTIRE response must be raw openui-lang " +
    "— no code fences, no markdown, no prose.",
});
```

`preamble` 会覆盖默认角色设定。要添加与当前任务有关的限制，可以使用 `additionalRules`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const SYSTEM_PROMPT = openuiLibrary.prompt({
  ...openuiPromptOptions,
  preamble: "You are a report generator...",
  additionalRules: [
    ...(openuiPromptOptions.additionalRules ?? []),
    "Always end the report with 3–4 follow-up query buttons using " +
    "Button({ type: 'continue_conversation' }, 'secondary') inside a " +
    "Card([CardHeader('Explore Further'), Buttons([...])], 'sunk').",
  ],
});
```

## 通过 `useStream` 注入系统提示词 {#inject-the-system-prompt-via-usestream}

将系统提示词作为每个新线程的首条消息发送。检查 `stream.messages.length === 0` 来判断线程是否刚创建，然后在消息列表开头加入一条 `system` 消息：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useCallback } from "react";
import { useStream } from "@langchain/react";

const SYSTEM_PROMPT = openuiLibrary.prompt({ ... });

export function App() {
  const stream = useStream({
    apiUrl: import.meta.env.VITE_LANGGRAPH_API_URL ?? "http://localhost:2024",
    assistantId: "openui",
  });

  const handleSubmit = useCallback(
    (text: string) => {
      // Inject the system prompt only on the first message of a new thread.
      // Subsequent messages already have it in their persisted history.
      const isNewThread = stream.messages.length === 0;
      stream.submit({
        messages: [
          ...(isNewThread
            ? [{ type: "system", content: SYSTEM_PROMPT }]
            : []),
          { type: "human", content: text },
        ],
      });
    },
    [stream],
  );

  // ...
}
```

## 通过 `Renderer` 渲染界面 {#render-with-the-renderer}

将 AI 消息的文本内容连同 `openuiLibrary` 一起传给 `Renderer`：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Renderer } from "@openuidev/react-lang";
import { openuiLibrary } from "@openuidev/react-ui/genui-lib";
import { AIMessage } from "langchain";

function MessageList({ messages, isLoading }) {
  const lastAiIdx = messages.reduce(
    (acc, msg, i) => (AIMessage.isInstance(msg) ? i : acc),
    -1,
  );

  return messages.map((msg, i) => {
    if (AIMessage.isInstance(msg)) {
      const text = msg.text;
      return (
        <Renderer
          key={msg.id ?? i}
          response={text}
          library={openuiLibrary}
          isStreaming={isLoading && i === lastAiIdx}
        />
      );
    }
    // ... human message bubble
  });
}
```

流式输出期间传入 `isStreaming={true}`。当某些变量尚未定义时，渲染器会等待后续内容抵达，再解析这些引用。

## openui-lang 格式 {#the-openui-lang-format}

模型编写的是程序，不是 JSON 规范。每一条语句都是赋值，`root` 是入口。官方提示词会把这些语法规则告诉模型，包括提前声明（Hoisting）：先写 `root`，让界面框架立即出现。

```
root = Stack([header, execSummary, kpis, marketSection])

header    = CardHeader("State of AI in 2025", "Comprehensive Analysis")
execSummary = MarkDownRenderer("## Executive Summary\n\nThe AI market reached...")

kpi1 = Card([CardHeader("$826B", "Global Market"), TextContent("42% YoY", "small")], "sunk")
kpi2 = Card([CardHeader("78%",   "Adoption"),       TextContent("Fortune 500",  "small")], "sunk")
kpis = Stack([kpi1, kpi2], "row", "m", "stretch", "start", true)

col1 = Col("Segment", "string")
col2 = Col("Revenue ($B)", "number")
tbl  = Table([col1, col2], [["Generative AI", 286], ["ML Infra", 198]])
s1   = Series("Revenue", [286, 198, 147])
ch1  = BarChart(["Gen AI", "ML Infra", "Vision"], [s1])
marketSection = Card([CardHeader("Market Breakdown"), tbl, ch1])
```

启用提前声明（推荐）后，模型会首先输出 `root` 行。页面结构随即出现，随后随着模型给出定义逐步填充各区块。

## 渐进渲染工具 {#progressive-rendering-utilities}

把 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 直接连到 `Renderer`，会导致每收到一个词元就重新渲染。一次响应可能因此产生数百次没有实际变化的解析。图表数据尚未抵达时，图表组件也可能崩溃。下面的工具用来处理这些问题：

| 问题 | 解决方式 |
| - | - |
| **字符串字面量尚未完整** | `truncateAtOpenString` / `closeOrTruncateOpenString`：在解析前丢弃或闭合未结束的字符串。 |
| **词元流引发频繁渲染** | `useStableText`：只在完整语句（`name = Expr(…)`）的边界更新渲染器。 |
| **图表因数据为空而崩溃** | `chartDataRefsResolved`：先确认图表的 `Series` 和标签数组已定义，再加入快照。 |
| **尚无 `root` 或需要备用入口** | `buildProgressiveRoot`：如果模型尚未输出 `root`，用现有顶层变量合成 `root = Stack([…])`。 |
| **下划线命名的标识符（Snake case）** | `sanitizeIdentifiers`：解析器只接受驼峰命名（camelCase），因此要转换模型输出的所有 `snake_case` 名称。 |

将下面的完整代码复制到项目，再把 `stable` 传给 `<Renderer>`：

````tsx expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type ActionEvent,
  BuiltinActionType,
  Renderer,
} from "@openuidev/react-lang";
import { openuiLibrary } from "@openuidev/react-ui/genui-lib";

/** Strip any markdown code fence the model may have emitted. */
function stripCodeFence(text: string): string {
  return text
    .replace(/^```[a-z]*\r?\n?/i, "")
    .replace(/\n?```\s*$/i, "")
    .trim();
}

/**
 * The openui-lang parser only accepts camelCase identifiers.
 * Convert any snake_case variable names the model emits; string content is untouched.
 */
function sanitizeIdentifiers(text: string): string {
  const toCamel = (s: string) =>
    s.replace(/_([a-zA-Z0-9])/g, (_, c: string) => c.toUpperCase());

  const snakeVars: string[] = [];
  for (const m of text.matchAll(/^([a-zA-Z][a-zA-Z0-9]*(?:_[a-zA-Z0-9]+)+)\s*=/gm)) {
    if (!snakeVars.includes(m[1])) snakeVars.push(m[1]);
  }
  if (snakeVars.length === 0) return text;

  let result = "";
  let inStr = false;
  let i = 0;
  while (i < text.length) {
    if (text[i] === "\\" && inStr) { result += text[i] + (text[i + 1] ?? ""); i += 2; continue; }
    if (text[i] === '"') { inStr = !inStr; result += text[i++]; continue; }
    if (!inStr) {
      let replaced = false;
      for (const v of snakeVars) {
        if (text.startsWith(v, i) && !/[a-zA-Z0-9_]/.test(text[i + v.length] ?? "")) {
          result += toCamel(v); i += v.length; replaced = true; break;
        }
      }
      if (!replaced) result += text[i++];
    } else {
      result += text[i++];
    }
  }
  return result;
}

/**
 * Walk the text tracking open strings. If the text ends mid-string, truncate to
 * the last safe newline — this prevents a partial string literal from consuming
 * any `root = Stack(…)` line we synthesise later.
 */
function truncateAtOpenString(text: string): string {
  let inStr = false;
  let lastSafeNewline = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "\\" && inStr) { i++; continue; }
    if (ch === '"') { inStr = !inStr; continue; }
    if (ch === "\n" && !inStr) lastSafeNewline = i;
  }
  return inStr ? text.slice(0, lastSafeNewline) : text;
}

/**
 * Like truncateAtOpenString, but synthesises a closing `")` when the partial
 * line is a TextContent statement. This lets text render token-by-token while
 * all other partial-string lines are still truncated.
 */
function closeOrTruncateOpenString(text: string): string {
  let inStr = false;
  let lastSafeNewline = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "\\" && inStr) { i++; continue; }
    if (ch === '"') { inStr = !inStr; continue; }
    if (ch === "\n" && !inStr) lastSafeNewline = i;
  }
  if (!inStr) return text;

  const safeText = lastSafeNewline > 0 ? text.slice(0, lastSafeNewline) : "";
  const partialLine = text.slice(lastSafeNewline > 0 ? lastSafeNewline + 1 : 0);

  if (/^[a-zA-Z][a-zA-Z0-9]*\s*=\s*TextContent\(/.test(partialLine)) {
    return (lastSafeNewline > 0 ? safeText + "\n" : "") + partialLine + '")';
  }
  return safeText;
}

/** Count lines that form a complete assignment ending with `)` or `]`. */
function countCompleteStatements(text: string): number {
  let count = 0;
  for (const line of text.split("\n")) {
    const t = line.trimEnd();
    if ((t.endsWith(")") || t.endsWith("]")) && /^[a-zA-Z]/.test(t)) count++;
  }
  return count;
}

const CHART_TYPES = new Set([
  "BarChart", "LineChart", "AreaChart", "RadarChart",
  "HorizontalBarChart", "PieChart", "RadialChart",
  "SingleStackedBarChart", "ScatterChart",
]);

const OPENUI_KEYWORDS = new Set([
  "true", "false", "null", "grouped", "stacked", "linear", "natural", "step",
  "pie", "donut", "string", "number", "action", "row", "column", "card", "sunk",
  "clear", "info", "warning", "error", "success", "neutral", "danger", "start",
  "end", "center", "between", "around", "evenly", "stretch", "baseline",
  "small", "default", "large", "none", "xs", "s", "m", "l", "xl",
  "horizontal", "vertical",
]);

/**
 * Chart components (recharts) crash with `.map() on null` when their labels or
 * series props are unresolved. Before committing a stable snapshot, verify that
 * every chart in the text has all its data variables already defined.
 */
function chartDataRefsResolved(text: string): boolean {
  const lines = text.split("\n");
  const complete = new Set<string>();
  for (const line of lines) {
    const t = line.trimEnd();
    const m = t.match(/^([a-zA-Z][a-zA-Z0-9]*)\s*=/);
    if (m && (t.endsWith(")") || t.endsWith("]"))) complete.add(m[1]);
  }
  for (const line of lines) {
    const t = line.trimEnd();
    const m = t.match(/^([a-zA-Z][a-zA-Z0-9]*)\s*=\s*([A-Z][a-zA-Z0-9]*)\(/);
    if (!m || !CHART_TYPES.has(m[2]) || !t.endsWith(")")) continue;
    const rhs = t.slice(t.indexOf("=") + 1).replace(/"(?:[^"\\]|\\.)*"/g, '""');
    for (const [, name] of rhs.matchAll(/\b([a-zA-Z][a-zA-Z0-9]*)\b/g)) {
      if (/^[a-z]/.test(name) && !OPENUI_KEYWORDS.has(name) && !complete.has(name))
        return false;
    }
  }
  return true;
}

/**
 * If the model hasn't written a `root = Stack(…)` yet, synthesise one from the
 * top-level variables (those defined but not referenced inside any other expression).
 * This enables progressive rendering even when the model writes root last.
 */
function buildProgressiveRoot(text: string): string {
  if (!text) return text;
  const safe = truncateAtOpenString(text);
  if (/^root\s*=/m.test(safe)) return safe;

  const defs: string[] = [];
  const seen = new Set<string>();
  for (const m of safe.matchAll(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=/gm)) {
    if (!seen.has(m[1])) { defs.push(m[1]); seen.add(m[1]); }
  }
  if (defs.length === 0) return safe;

  const referenced = new Set<string>();
  for (const line of safe.split("\n")) {
    const thisVar = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=/)?.[1];
    const stripped = line.replace(/"(?:[^"\\]|\\.)*"/g, '""');
    for (const v of defs) {
      if (v !== thisVar && new RegExp(`\\b${v}\\b`).test(stripped)) referenced.add(v);
    }
  }

  const topLevel = defs.filter((v) => !referenced.has(v));
  const rootVars = topLevel.length > 0 ? topLevel : defs;
  return `${safe.trimEnd()}\nroot = Stack([${rootVars.join(", ")}], "column", "l")`;
}

/**
 * Gate Renderer updates to moments when at least one new *complete* statement
 * has arrived. This eliminates hundreds of no-op re-parses during streaming.
 *
 * Special case: TextContent lines update token-by-token (via closeOrTruncate)
 * so text renders progressively without waiting for the full line to complete.
 */
function useStableText(raw: string, isStreaming: boolean): string {
  const [stable, setStable] = useState<string>("");
  const lastCount = useRef(0);

  useEffect(() => {
    const safe = truncateAtOpenString(raw);         // strict — for counting only
    const enhanced = closeOrTruncateOpenString(raw); // display — closes partial TextContent

    if (!isStreaming) { setStable(enhanced); return; }

    const count = countCompleteStatements(safe);
    const newComplete = count > lastCount.current && chartDataRefsResolved(safe);
    const partialTextContent = enhanced !== safe;

    if (newComplete || partialTextContent) {
      if (newComplete) lastCount.current = count;
      setStable(enhanced);
    }
  }, [raw, isStreaming]);

  return stable;
}

function AIMessageView({
  raw,
  isStreaming,
  onSubmit,
}: {
  raw: string;
  isStreaming: boolean;
  onSubmit: (text: string) => void;
}) {
  const stable = useStableText(raw, isStreaming);
  const processed = useMemo(() => buildProgressiveRoot(stable), [stable]);

  const handleAction = useCallback(
    (event: ActionEvent) => {
      if (event.type === BuiltinActionType.ContinueConversation) {
        onSubmit(event.humanFriendlyMessage);
      }
    },
    [onSubmit],
  );

  if (!processed) return null;

  return (
    <Renderer
      response={processed}
      library={openuiLibrary}
      isStreaming={isStreaming}
      onAction={handleAction}
    />
  );
}

export function MessageList({ messages, isLoading, onSubmit }) {
  const lastAiIdx = messages.reduce(
    (acc, msg, i) => (msg.getType() === "ai" ? i : acc),
    -1,
  );

  return messages.map((msg, i) => {
    if (msg.getType() === "human") {
      return (
        <div key={msg.id ?? i} className="flex justify-end">
          <div className="user-bubble">
            {msg.text}
          </div>
        </div>
      );
    }

    if (msg.getType() === "ai") {
      const raw = sanitizeIdentifiers(
        stripCodeFence(msg.text),
      );
      if (!raw) return null;
      return (
        <div key={msg.id ?? i}>
          <AIMessageView
            raw={raw}
            isStreaming={isLoading && i === lastAiIdx}
            onSubmit={onSubmit}
          />
        </div>
      );
    }

    return null;
  });
}
````

## 后续查询 {#follow-up-queries}

OpenUI 的 `Button` 组件支持 `continue_conversation` 操作。用户点击追问按钮时，`Renderer` 会触发 `onAction`，上面的 `AIMessageView` 将按钮文字作为下一条用户消息提交。这与用户在输入框手动输入走的是同一套逻辑。

通过系统提示词中的 `additionalRules`，为每份报表加入一个 “Explore Further（进一步探索）”区块：

```
followUp1 = Button("Compare AI leaders 2024 vs 2025", { type: "continue_conversation" }, "secondary")
followUp2 = Button("Global AI investment breakdown",  { type: "continue_conversation" }, "secondary")
followUpBtns = Buttons([followUp1, followUp2], "row")
followUpCard  = Card([CardHeader("Explore Further"), followUpBtns], "sunk")
root = Stack([..., followUpCard])
```

## 使用 Deep Agents 构建并行仪表盘 {#build-a-parallel-dashboard-with-deep-agents}

上述流程把一个 OpenUI 程序渲染成一个界面。稍复杂的应用可以使用 [Deep Agents（深度智能体）](https://docs.langchain.com/oss/javascript/deepagents/overview.md) 的协调器，将工作分给多个专门的智能体。每个智能体并行输出自己的 OpenUI 面板，所有面板共用一个 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 连接。[OpenUI 并行仪表盘示例](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/openui)接收一份仪表盘需求，生成独立流式更新的 Stripe、PostHog、GitHub 和日历面板，无需自定义图，也无需自己拆分事件流。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{
  init: {
    "fontFamily": "monospace",
    "flowchart": {
      "curve": "curve"
    }
  }
}%%
graph LR
  BRIEF["User brief"]
  COORD["Deep Agents coordinator"]
  PANELS["Stripe / PostHog / GitHub / Calendar panel agents"]
  SUBAGENTS["stream.subagents"]
  RENDERER["Renderer per panel"]

  BRIEF --> COORD
  COORD --"parallel task() calls"--> PANELS
  PANELS --"namespaced events"--> SUBAGENTS
  SUBAGENTS --"useMessages(stream, snapshot)"--> RENDERER
```

### 共用一个 OpenUI 组件库 {#share-one-openui-library}

服务端用它生成面板提示词，客户端把它作为 `Renderer` 属性传入。两端使用同一个库对象，确保模型被允许使用的组件都能被渲染器绘制：

```ts library.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { openuiChatLibrary, openuiChatPromptOptions } from "@openuidev/react-ui";

export const library = openuiChatLibrary;
export const promptOptions = openuiChatPromptOptions;
```

### 定义协调器与面板智能体 {#define-the-coordinator-and-panel-agents}

[`createDeepAgent`](https://reference.langchain.com/javascript/deepagents/agent/createDeepAgent) 创建一个只负责路由的协调器。它选出完成需求所需的专家，并在一条消息中发出所有 `task()` 调用，使各面板并行运行。面板子智能体共用一份预先生成的 OpenUI 系统提示词，并且每个子智能体只能使用与自身数据领域相关的工具。

```ts expandable agent.ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createDeepAgent, type SubAgent } from "deepagents";

import { library, promptOptions } from "./library.js";
import { calendarTools, githubTools, posthogTools, stripeTools } from "./tools.js";

// The coordinator only routes, so a fast model handles it; panels generate
// strict openui-lang and stay on the frontier model.
const COORDINATOR_MODEL = "openai:gpt-5.4-mini";
const PANEL_MODEL = "openai:gpt-6.1-sol";

// Generate the shared panel prompt once at module load so the model prefix
// stays stable for provider prompt caching.
const PANEL_SYSTEM_PROMPT = library.prompt({
  ...promptOptions,
  preamble:
    "Build one panel of a live executive dashboard. Follow the coordinator's " +
    "task exactly and stay within the data available from your tools.",
  additionalRules: [
    ...(promptOptions.additionalRules ?? []),
    "Use your available data tools before writing the panel.",
    "Return the complete openui-lang program and nothing else.",
    "Emit the `root` statement on the first line so rendering can start immediately.",
  ],
});

const subagents: SubAgent[] = [
  {
    name: "stripe-panel",
    model: PANEL_MODEL,
    description: "Builds the revenue and payments panel from Stripe data.",
    systemPrompt: PANEL_SYSTEM_PROMPT,
    tools: stripeTools,
  },
  // posthog-panel, github-panel, and calendar-panel follow the same shape.
];

const COORDINATOR_PROMPT = `You orchestrate a live executive dashboard.

1. Delegate immediately. Never write openui-lang yourself.
2. Launch all selected specialists in a SINGLE message, one task call per
   panel, so they run concurrently.
3. Give each task a distinct, self-contained description.
4. After the tasks complete, reply with one short plain-text summary.`;

export const dashboard = createDeepAgent({
  model: COORDINATOR_MODEL,
  systemPrompt: COORDINATOR_PROMPT,
  subagents,
});
```

协调器不会编写 openui-lang。各面板智能体先调用自己的工具，再返回一个完整程序。程序以 `root` 开头，所以渲染器可以在模型完成其余语句之前开始绘制。

### 注册图 {#register-the-graph}

在 `langgraph.json` 中指定导出的协调器：

```json langgraph.json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "node_version": "22",
  "graphs": {
    "dashboard": "./src/agent.ts:dashboard"
  },
  "env": "../../.env"
}
```

### 在前端发现并渲染面板 {#discover-and-render-panels-on-the-frontend}

一个 `useStream` 连接承载协调器及所有面板的数据。面板不需要预先写死：每个并行 `task()` 调用会在 `stream.subagents` 中形成一个快照。对每个快照调用 `useMessages(stream, snapshot)`，让对应面板只收到本子智能体的消息，再把它的 OpenUI 程序交给独立的 `Renderer`：

```tsx expandable App.tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { memo } from "react";

import type { SubagentDiscoverySnapshot } from "@langchain/langgraph-sdk/stream";
import { useMessages, useStream } from "@langchain/react";
import { Renderer, type ActionEvent } from "@openuidev/react-lang";

import { library } from "./library";

// One panel, scoped to one subagent. Memoized so the app shell's re-renders
// never reach this Renderer; the panel's own tokens arrive through useMessages.
const Panel = memo(function Panel({
  stream,
  snapshot,
  isStreaming,
  onAction,
}: {
  stream: ReturnType<typeof useStream>;
  snapshot: SubagentDiscoverySnapshot;
  isStreaming: boolean;
  onAction: (event: ActionEvent) => void;
}) {
  const messages = useMessages(stream, snapshot);
  // The program is the last AI message whose text starts with `root =`.
  const program = programFromMessages(messages);

  if (program === "") return <PanelSkeleton name={snapshot.name} />;

  return (
    <Renderer
      response={program}
      library={library}
      isStreaming={isStreaming}
      onAction={onAction}
    />
  );
});

export function Dashboard() {
  const stream = useStream({
    assistantId: "dashboard",
    apiUrl: import.meta.env.VITE_LANGGRAPH_API_URL ?? "http://localhost:2024",
  });

  // Discover top-level panels from the stream; the layout adapts to whichever
  // specialists the coordinator delegated.
  const panels = [...stream.subagents.values()].filter(
    (snapshot) => snapshot.parentId === null,
  );

  return (
    <main>
      {panels.map((snapshot) => (
        <Panel
          key={snapshot.id}
          stream={stream}
          snapshot={snapshot}
          isStreaming={snapshot.status === "running" && stream.isLoading}
          onAction={(event) => {
            // Handle continue_conversation and open_url actions.
          }}
        />
      ))}
    </main>
  );
}
```

SDK 不会把子智能体的词元事件放进根状态容器。加上每个 `Panel` 都按其快照的对象标识缓存，一个面板收到新词元时不会导致另一个面板重新渲染。

## 最佳实践 {#best-practices}

- **在加载模块时生成系统提示词。** 不要在 React 组件里生成。提示词有数 KB，只需计算一次。
- **只在新线程中注入系统提示词。** 检查 `stream.messages.length === 0`，已有对话的后续轮次跳过注入，避免重复加入提示词。
- **使用提前声明的顺序。** 先写 `root = Stack([...])`，立即展示界面框架，再随着模型给出定义逐步填充各区块。
- **等语句完整后才更新。** 等一条完整语句（`name = ComponentCall(...)`）到达再更新渲染器，避免每收到一个词元就重新渲染。
- **渲染前检查图表数据。** 图表组件需要确保稳定快照中已定义 `Series` 和标签数组。
- **变量使用驼峰命名。** openui-lang 解析器只接受 camelCase 标识符，可在系统提示词的 `additionalRules` 中强调这一限制。
- **一条消息同时分派所有面板。** 将面板分派给 Deep Agents 专家时，在协调器的一条消息中发出所有 `task()` 调用，让面板并行接收流。
- **按子智能体隔离面板。** 在 `stream.subagents` 中查找面板，并将每个快照传给 `useMessages(stream, snapshot)`。这样各面板只渲染自己的子智能体输出。

***

[通过 MCP 将这些文档连接到智能体](https://docs.langchain.com/use-these-docs.md)，实时查阅文档。

[在 GitHub 上编辑英文原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/integrations/openui.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
