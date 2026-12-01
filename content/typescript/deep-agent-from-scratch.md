---
title: "Build a data analysis agent from scratch"
titleZh: "从头构建数据分析智能体"
source: https://docs.langchain.com/oss/javascript/langchain/deep-agent-from-scratch
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 从头构建数据分析智能体

> 使用 `createAgent` 和 Deep Agents 中间件，逐步构建数据分析智能体。

本指南从最基础的结构出发，使用 `createAgent` 和 Deep Agents 中间件构建一个数据分析智能体。

`createAgent` 和 `createDeepAgent` 都允许你精细控制工具、记忆等能力。
主要区别在于，Deep Agents 已内置规划、文件系统工具和子智能体等常用能力。
如果 Deep Agents 的默认运行框架不适合你的需求，本指南会从 `createAgent` 开始逐一组装各个组件，让你看清每个组件提供的能力，并按需要选择和替换。

按本指南构建的智能体能够：

1. 接收并分析 CSV 文件
2. 在隔离的沙箱中编写并执行 Python 代码
3. 将可视化工作委派给专门的子智能体
4. 从技能文件加载数据分析方法

最终组装出的能力与 `createDeepAgent` 的默认配置相同。

## 学习内容 {#what-you-will-learn}

每一步都在同一个数据分析智能体上增加一种能力：

| 步骤 | 缺少该能力时的问题 | 新增能力 |
| --- | --- | --- |
| 最简智能体 | 无 | 基础循环：模型和工具，不使用运行框架 |
| 沙箱与文件系统 | 智能体无法读取 CSV 或运行 Python | 隔离的[后端](https://docs.langchain.com/oss/javascript/deepagents/backends.md)，以及文件操作和命令执行工具 |
| 摘要 | 长会话会达到上下文上限 | 自动压缩历史记录 |
| 技能 | 领域规则会让系统提示词变长 | 通过[渐进式披露](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills-sql-assistant.md)按需加载专业知识 |
| 子智能体 | 反复修改图表会挤占主会话的上下文 | 隔离的子智能体和并行委派 |

## 准备工作 {#setup}

**1. 安装软件包**

安装本教程所需的软件包：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install deepagents langsmith
```

**2. 设置 LangSmith API 密钥**

本教程使用 [`LangSmithSandbox`](https://reference.langchain.com/javascript/deepagents/backends/LangSmithSandbox)，它通过 `SandboxClient` 创建沙箱。客户端从环境变量读取 `LANGSMITH_API_KEY`，用于向 LangSmith 验证身份，因此运行教程需要 API 密钥。设置 LangSmith 后，还可以查看智能体执行过程中的追踪记录。

1. [注册免费账号](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-deep-agent-from-scratch)，可使用 Google、GitHub 或电子邮箱。
2. 在 **Settings（设置）> API Keys（API 密钥）**中[创建 API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)。
3. 将 LangSmith API 密钥导出到环境变量：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_API_KEY=...
```

4. 启用追踪，以便逐步添加组件后检查工具调用、中间件步骤和子智能体委派：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING=true
```

**3. 设置模型供应商的 API 密钥**

将示例所用模型供应商的 API 密钥导出到环境变量：

> [tab] Google
>
> ```bash Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export GOOGLE_API_KEY=...
> ```

> [tab] OpenAI
>
> ```bash OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export OPENAI_API_KEY=...
> ```

> [tab] Anthropic
>
> ```bash Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export ANTHROPIC_API_KEY=...
> ```

> [tab] OpenRouter
>
> ```bash OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export OPENROUTER_API_KEY=...
> ```

> [tab] Fireworks
>
> ```bash Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export FIREWORKS_API_KEY=...
> ```

> [tab] Baseten
>
> ```bash Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export BASETEN_API_KEY=...
> ```

> [tab] Ollama
>
> ```bash Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Local: Ollama must be running on your machine
> # Cloud: Set your Ollama API key for hosted inference
> export OLLAMA_API_KEY=...
> ```

## 构建智能体 {#build-the-agent}

## 创建最简智能体 {#create-the-minimal-agent}

数据分析智能体需要的不只是一个聊天循环，但可以先从只有模型和循环的基础版本开始。

使用 [`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent)，并指定所需模型：

> [tab] Google
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
>
> let agent = createAgent({
>   model: "google:gemini-4-hydrogen",
>   tools: [],
> });
> ```

> [tab] OpenAI
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
>
> let agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [],
> });
> ```

> [tab] Anthropic
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
>
> let agent = createAgent({
>   model: "anthropic:claude-sonnet-5",
>   tools: [],
> });
> ```

> [tab] OpenRouter
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
>
> let agent = createAgent({
>   model: "openrouter:z-ai/glm-5.2",
>   tools: [],
> });
> ```

> [tab] Fireworks
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
>
> let agent = createAgent({
>   model: "fireworks:accounts/fireworks/models/glm-5p2",
>   tools: [],
> });
> ```

> [tab] Baseten
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
>
> let agent = createAgent({
>   model: "baseten:zai-org/GLM-5.2",
>   tools: [],
> });
> ```

> [tab] Ollama
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createAgent } from "langchain";
>
> let agent = createAgent({
>   model: "ollama:north-mini-code-1.0",
>   tools: [],
> });
> ```

这段代码可以运行，但此时智能体没有可访问的文件系统，也不能执行代码。如果让它分析 CSV 文件，它只能根据提示词猜测。接下来会添加实际的文件访问和代码执行能力。

## 添加沙箱后端 {#add-a-sandbox-backend}

为了高效分析数据，智能体需要能够执行处理文件的代码。这需要两项能力：

* 一个隔离的[沙箱](https://docs.langchain.com/oss/javascript/deepagents/sandboxes.md)。智能体可以在里面保存文件并运行处理文件的代码，无需访问宿主机。

* 一个[后端](https://docs.langchain.com/oss/javascript/deepagents/backends.md)。它通过[文件系统中间件（`createFilesystemMiddleware`）](https://reference.langchain.com/javascript/deepagents/middleware/createFilesystemMiddleware)提供沙箱文件操作工具（`read_file`、`write_file`、`edit_file`、`glob` 和 `grep`）。由于 `LangSmithSandbox` 实现了沙箱协议，该中间件还会添加 `execute` 工具，让智能体可以运行 Shell 命令。

[`LangSmithSandbox`](https://reference.langchain.com/javascript/deepagents/backends/LangSmithSandbox) 提供存储文件和运行命令的环境；[文件系统中间件](https://reference.langchain.com/javascript/deepagents/middleware/createFilesystemMiddleware)将这些能力作为工具交给模型。日后换成其他后端，仍可使用同一个中间件。

[`LangSmithSandbox`](https://reference.langchain.com/javascript/deepagents/backends/LangSmithSandbox) 为智能体提供隔离环境，其中包含文件系统，以及运行 Shell 命令的 `execute` 工具。智能体可以安装软件包、编写并运行脚本，而不影响宿主机。若要使用自定义镜像启动而不是默认运行环境，请给 `LangSmithSandbox.create()` 传入 `snapshotId`，详见[沙箱快照](https://docs.langchain.com/langsmith/sandbox-snapshots.md)。

用包含[文件系统中间件](https://reference.langchain.com/javascript/deepagents/middleware/createFilesystemMiddleware)的版本替换上一步的智能体：

> [tab] Google
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createFilesystemMiddleware, LangSmithSandbox } from "deepagents";
> import { SandboxClient } from "langsmith/sandbox";
>
> const client = new SandboxClient();
> const sandbox = await client.createSandbox({
>   name: "langchain-docs",
>   snapshotName: "docs-test-ci",
> });
> const backend = new LangSmithSandbox({ sandbox });
>
> agent = createAgent({
>   model: "google:gemini-4-hydrogen",
>   tools: [],
>   middleware: [createFilesystemMiddleware({ backend })],
> });
> ```

> [tab] OpenAI
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createFilesystemMiddleware, LangSmithSandbox } from "deepagents";
> import { SandboxClient } from "langsmith/sandbox";
>
> const client = new SandboxClient();
> const sandbox = await client.createSandbox({
>   name: "langchain-docs",
>   snapshotName: "docs-test-ci",
> });
> const backend = new LangSmithSandbox({ sandbox });
>
> agent = createAgent({
>   model: "openai:gpt-6.1-sol",
>   tools: [],
>   middleware: [createFilesystemMiddleware({ backend })],
> });
> ```

> [tab] Anthropic
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createFilesystemMiddleware, LangSmithSandbox } from "deepagents";
> import { SandboxClient } from "langsmith/sandbox";
>
> const client = new SandboxClient();
> const sandbox = await client.createSandbox({
>   name: "langchain-docs",
>   snapshotName: "docs-test-ci",
> });
> const backend = new LangSmithSandbox({ sandbox });
>
> agent = createAgent({
>   model: "anthropic:claude-sonnet-5",
>   tools: [],
>   middleware: [createFilesystemMiddleware({ backend })],
> });
> ```

> [tab] OpenRouter
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createFilesystemMiddleware, LangSmithSandbox } from "deepagents";
> import { SandboxClient } from "langsmith/sandbox";
>
> const client = new SandboxClient();
> const sandbox = await client.createSandbox({
>   name: "langchain-docs",
>   snapshotName: "docs-test-ci",
> });
> const backend = new LangSmithSandbox({ sandbox });
>
> agent = createAgent({
>   model: "openrouter:z-ai/glm-5.2",
>   tools: [],
>   middleware: [createFilesystemMiddleware({ backend })],
> });
> ```

> [tab] Fireworks
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createFilesystemMiddleware, LangSmithSandbox } from "deepagents";
> import { SandboxClient } from "langsmith/sandbox";
>
> const client = new SandboxClient();
> const sandbox = await client.createSandbox({
>   name: "langchain-docs",
>   snapshotName: "docs-test-ci",
> });
> const backend = new LangSmithSandbox({ sandbox });
>
> agent = createAgent({
>   model: "fireworks:accounts/fireworks/models/glm-5p2",
>   tools: [],
>   middleware: [createFilesystemMiddleware({ backend })],
> });
> ```

> [tab] Baseten
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createFilesystemMiddleware, LangSmithSandbox } from "deepagents";
> import { SandboxClient } from "langsmith/sandbox";
>
> const client = new SandboxClient();
> const sandbox = await client.createSandbox({
>   name: "langchain-docs",
>   snapshotName: "docs-test-ci",
> });
> const backend = new LangSmithSandbox({ sandbox });
>
> agent = createAgent({
>   model: "baseten:zai-org/GLM-5.2",
>   tools: [],
>   middleware: [createFilesystemMiddleware({ backend })],
> });
> ```

> [tab] Ollama
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createFilesystemMiddleware, LangSmithSandbox } from "deepagents";
> import { SandboxClient } from "langsmith/sandbox";
>
> const client = new SandboxClient();
> const sandbox = await client.createSandbox({
>   name: "langchain-docs",
>   snapshotName: "docs-test-ci",
> });
> const backend = new LangSmithSandbox({ sandbox });
>
> agent = createAgent({
>   model: "ollama:north-mini-code-1.0",
>   tools: [],
>   middleware: [createFilesystemMiddleware({ backend })],
> });
> ```

沙箱和本地电脑使用不同的文件系统。调用智能体前，需要先把所需文件上传到沙箱：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const rows = [
  ["Date", "Product", "Units", "Revenue"],
  ["2025-08-01", "Widget A", "10", "250"],
  ["2025-08-02", "Widget B", "5", "125"],
  ["2025-08-03", "Widget A", "7", "175"],
  ["2025-08-04", "Widget C", "3", "90"],
];

const csv = rows.map((row) => row.join(",")).join("\n");
const encoder = new TextEncoder();
await backend.uploadFiles([["/sales.csv", encoder.encode(csv)]]);

const uploadStream = await agent.streamEvents(
  {
    messages: [
      {
        role: "user",
        content:
          "Read /sales.csv and summarize total revenue by product in one sentence. Do not run shell commands.",
      },
    ],
  },
  { version: "v3", recursionLimit: 8 },
);

await Promise.all([
  (async () => {
    for await (const message of uploadStream.messages) {
      console.log(await message.text);
    }
  })(),
  uploadStream.output,
]);
```

> [!NOTE]
>
> 使用 [`LangSmithSandbox`](https://reference.langchain.com/javascript/deepagents/backends/LangSmithSandbox) 时，上传路径必须是绝对 POSIX 路径，例如 `/sales.csv`。`sales.csv` 等相对路径会触发 `invalid_path` 错误，文件不会写入沙箱。

将前面各步的代码合并为一个脚本并运行：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npx tsx analyze-sales.ts
```

首次运行时，LangSmith 会创建沙箱，这可能需要几秒钟。脚本会上传 `sales.csv`，以流式方式运行智能体，并打印收到的助手消息。输出应包含对示例销售数据的分析，例如各产品的营收、销量最高的产品，以及简短的趋势说明。具体措辞因每次模型运行而异。

在 [LangSmith](https://smith.langchain.com/?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-deep-agent-from-scratch) 中打开这次运行，可以看到智能体在回复前调用文件系统工具（`read_file`，以及在沙箱里运行 Python 时用到的 `execute`）。

## 添加上下文管理 {#add-context-management}

第二步结束后，每条工具调用结果仍会留在消息历史中。实际分析过程往往包含多张图表、运行失败的脚本和大量 `read_file` 输出，很快就会用满上下文窗口。

历史记录过长时，[摘要中间件](https://reference.langchain.com/javascript/langchain/index/summarizationMiddleware)会压缩较早的轮次，让智能体继续运行，无需手动删减消息。第一次询问 `sales.csv` 时可能感觉不到区别，但遇到「再按产品分组，画出月度趋势」这类追问时，摘要就很有用。

在第二步智能体的中间件列表中加入[摘要中间件](https://reference.langchain.com/javascript/langchain/index/summarizationMiddleware)：

> [tab] Google
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSummarizationMiddleware } from "deepagents";
>
> let model = "google:gemini-4-hydrogen";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({
>       model,
>       backend,
>     }),
>   ],
> });
> ```

> [tab] OpenAI
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSummarizationMiddleware } from "deepagents";
>
> let model = "openai:gpt-6.1-sol";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({
>       model,
>       backend,
>     }),
>   ],
> });
> ```

> [tab] Anthropic
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSummarizationMiddleware } from "deepagents";
>
> let model = "anthropic:claude-sonnet-5";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({
>       model,
>       backend,
>     }),
>   ],
> });
> ```

> [tab] OpenRouter
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSummarizationMiddleware } from "deepagents";
>
> let model = "openrouter:z-ai/glm-5.2";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({
>       model,
>       backend,
>     }),
>   ],
> });
> ```

> [tab] Fireworks
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSummarizationMiddleware } from "deepagents";
>
> let model = "fireworks:accounts/fireworks/models/glm-5p2";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({
>       model,
>       backend,
>     }),
>   ],
> });
> ```

> [tab] Baseten
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSummarizationMiddleware } from "deepagents";
>
> let model = "baseten:zai-org/GLM-5.2";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({
>       model,
>       backend,
>     }),
>   ],
> });
> ```

> [tab] Ollama
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSummarizationMiddleware } from "deepagents";
>
> let model = "ollama:north-mini-code-1.0";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({
>       model,
>       backend,
>     }),
>   ],
> });
> ```

运行多轮会话，观察摘要中间件如何工作。完成初步分析后，继续提问，让智能体读取更多文件或运行更多脚本。在 LangSmith 中，查看后续模型调用之前是否出现摘要步骤。详见[上下文工程](https://docs.langchain.com/oss/javascript/langchain/context-engineering.md)。

## 添加技能 {#add-skills}

[技能](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills-sql-assistant.md)通过渐进式披露，让智能体按需获得领域知识。技能可以包含多步工作流程、规则和约定。把信息放入技能后，默认不会把它加入系统提示词，因此只有任务确实需要这些信息时，才会消耗相应的 token。

智能体启动时只会看到各项技能的精简元数据。如果任务需要某项技能，它才会加载完整的技能文件。

在技能目录中创建一个技能文件：

```
skills/
  pandas-patterns/
    SKILL.md
```

```markdown theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
---
name: pandas-patterns
description: Common pandas and matplotlib patterns for data analysis and visualization
---

## Data loading
Use `pd.read_csv()` for CSV files. Always check `df.info()` and `df.describe()` first.

## Visualization
Use `matplotlib` for bar charts, `seaborn` for statistical plots.
Save figures with `plt.savefig("output.png", dpi=150, bbox_inches="tight")`.

## Reporting
Write a markdown summary to `report.md` alongside any generated charts.
```

此技能说明应如何完成可视化。

使用 [`LangSmithSandbox`](https://reference.langchain.com/javascript/deepagents/backends/LangSmithSandbox) 时，技能路径指向沙箱文件系统，而不是本地机器。配置[技能中间件](https://reference.langchain.com/javascript/deepagents/middleware/createSkillsMiddleware)之前，请先上传本地 `skills/` 目录：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const skillsDir = resolve(
  fileURLToPath(new URL(".", import.meta.url)),
  "skills",
);
const skillFiles: Array<[string, Uint8Array]> = [];

function collectSkillFiles(dir: string): void {
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      collectSkillFiles(fullPath);
    } else {
      const rel = relative(skillsDir, fullPath).replace(/\\/g, "/");
      skillFiles.push([`/skills/${rel}`, readFileSync(fullPath)]);
    }
  }
}

collectSkillFiles(skillsDir);
await backend.uploadFiles(skillFiles);
```

然后添加[技能中间件](https://reference.langchain.com/javascript/deepagents/middleware/createSkillsMiddleware)，创建带有这些技能的智能体：

> [tab] Google
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSkillsMiddleware } from "deepagents";
>
> model = "google:gemini-4-hydrogen";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>   ],
> });
> ```

> [tab] OpenAI
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSkillsMiddleware } from "deepagents";
>
> model = "openai:gpt-6.1-sol";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>   ],
> });
> ```

> [tab] Anthropic
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSkillsMiddleware } from "deepagents";
>
> model = "anthropic:claude-sonnet-5";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>   ],
> });
> ```

> [tab] OpenRouter
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSkillsMiddleware } from "deepagents";
>
> model = "openrouter:z-ai/glm-5.2";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>   ],
> });
> ```

> [tab] Fireworks
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSkillsMiddleware } from "deepagents";
>
> model = "fireworks:accounts/fireworks/models/glm-5p2";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>   ],
> });
> ```

> [tab] Baseten
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSkillsMiddleware } from "deepagents";
>
> model = "baseten:zai-org/GLM-5.2";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>   ],
> });
> ```

> [tab] Ollama
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { createSkillsMiddleware } from "deepagents";
>
> model = "ollama:north-mini-code-1.0";
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>   ],
> });
> ```

可以试试这样的提示词：「用我们的 pandas 分析规范分析 sales.csv。」当智能体需要绘图或撰写报告的指引时，就会加载该技能。如果另一个问题用不到该技能，智能体就不会加载它。

## 添加可视化子智能体 {#add-a-visualization-subagent}

有些任务会产生大量中间输出，例如脚本草稿、运行失败的记录和文件读取结果。如果都留在同一个线程中，会挤占主智能体的上下文。[子智能体](https://docs.langchain.com/oss/javascript/deepagents/subagents.md)使用独立的上下文窗口，因此主管智能体只看到最终结果，而不会收到每次工具调用。这样可以让主分析过程保持专注，也为后续提问留出空间。

生成图表就适合交给子智能体。画图常常要反复修改 Python 脚本、安装软件包、阅读错误输出，才能得到最终图形。以下 `visualizer` 子智能体可以独立处理这些工作，同时主智能体继续规划和分析。配合[待办列表中间件](https://reference.langchain.com/javascript/langchain/index/todoListMiddleware)，主智能体还可以并行委派图表任务，无需逐张等待。

在第四步的智能体中加入[待办列表中间件](https://reference.langchain.com/javascript/langchain/index/todoListMiddleware)和[子智能体中间件](https://reference.langchain.com/javascript/deepagents/middleware/createSubAgentMiddleware)：

> [tab] Google
>
> ```ts Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { todoListMiddleware } from "langchain";
> import { createSubAgentMiddleware, type SubAgent } from "deepagents";
>
> model = "google:gemini-4-hydrogen";
>
> const visualizer: SubAgent = {
>   name: "visualizer",
>   description:
>     "Generates charts and visualizations from data files in the sandbox.",
>   systemPrompt:
>     "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
>   tools: [],
>   model,
> };
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>     todoListMiddleware(),
>     createSubAgentMiddleware({
>       defaultModel: model,
>       defaultTools: [],
>       subagents: [visualizer],
>     }),
>   ],
> });
> ```

> [tab] OpenAI
>
> ```ts OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { todoListMiddleware } from "langchain";
> import { createSubAgentMiddleware, type SubAgent } from "deepagents";
>
> model = "openai:gpt-6.1-sol";
>
> const visualizer: SubAgent = {
>   name: "visualizer",
>   description:
>     "Generates charts and visualizations from data files in the sandbox.",
>   systemPrompt:
>     "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
>   tools: [],
>   model,
> };
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>     todoListMiddleware(),
>     createSubAgentMiddleware({
>       defaultModel: model,
>       defaultTools: [],
>       subagents: [visualizer],
>     }),
>   ],
> });
> ```

> [tab] Anthropic
>
> ```ts Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { todoListMiddleware } from "langchain";
> import { createSubAgentMiddleware, type SubAgent } from "deepagents";
>
> model = "anthropic:claude-sonnet-5";
>
> const visualizer: SubAgent = {
>   name: "visualizer",
>   description:
>     "Generates charts and visualizations from data files in the sandbox.",
>   systemPrompt:
>     "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
>   tools: [],
>   model,
> };
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>     todoListMiddleware(),
>     createSubAgentMiddleware({
>       defaultModel: model,
>       defaultTools: [],
>       subagents: [visualizer],
>     }),
>   ],
> });
> ```

> [tab] OpenRouter
>
> ```ts OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { todoListMiddleware } from "langchain";
> import { createSubAgentMiddleware, type SubAgent } from "deepagents";
>
> model = "openrouter:z-ai/glm-5.2";
>
> const visualizer: SubAgent = {
>   name: "visualizer",
>   description:
>     "Generates charts and visualizations from data files in the sandbox.",
>   systemPrompt:
>     "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
>   tools: [],
>   model,
> };
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>     todoListMiddleware(),
>     createSubAgentMiddleware({
>       defaultModel: model,
>       defaultTools: [],
>       subagents: [visualizer],
>     }),
>   ],
> });
> ```

> [tab] Fireworks
>
> ```ts Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { todoListMiddleware } from "langchain";
> import { createSubAgentMiddleware, type SubAgent } from "deepagents";
>
> model = "fireworks:accounts/fireworks/models/glm-5p2";
>
> const visualizer: SubAgent = {
>   name: "visualizer",
>   description:
>     "Generates charts and visualizations from data files in the sandbox.",
>   systemPrompt:
>     "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
>   tools: [],
>   model,
> };
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>     todoListMiddleware(),
>     createSubAgentMiddleware({
>       defaultModel: model,
>       defaultTools: [],
>       subagents: [visualizer],
>     }),
>   ],
> });
> ```

> [tab] Baseten
>
> ```ts Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { todoListMiddleware } from "langchain";
> import { createSubAgentMiddleware, type SubAgent } from "deepagents";
>
> model = "baseten:zai-org/GLM-5.2";
>
> const visualizer: SubAgent = {
>   name: "visualizer",
>   description:
>     "Generates charts and visualizations from data files in the sandbox.",
>   systemPrompt:
>     "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
>   tools: [],
>   model,
> };
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>     todoListMiddleware(),
>     createSubAgentMiddleware({
>       defaultModel: model,
>       defaultTools: [],
>       subagents: [visualizer],
>     }),
>   ],
> });
> ```

> [tab] Ollama
>
> ```ts Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { todoListMiddleware } from "langchain";
> import { createSubAgentMiddleware, type SubAgent } from "deepagents";
>
> model = "ollama:north-mini-code-1.0";
>
> const visualizer: SubAgent = {
>   name: "visualizer",
>   description:
>     "Generates charts and visualizations from data files in the sandbox.",
>   systemPrompt:
>     "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
>   tools: [],
>   model,
> };
>
> agent = createAgent({
>   model,
>   tools: [],
>   middleware: [
>     createFilesystemMiddleware({ backend }),
>     createSummarizationMiddleware({ model, backend }),
>     createSkillsMiddleware({ backend, sources: ["/skills/"] }),
>     todoListMiddleware(),
>     createSubAgentMiddleware({
>       defaultModel: model,
>       defaultTools: [],
>       subagents: [visualizer],
>     }),
>   ],
> });
> ```

可以试试这样的提示词：「分析 sales.csv，然后按产品绘制营收柱状图。」主智能体负责分析和规划，通过 `task` 工具将图表生成委派给 `visualizer` 子智能体。

如果在[准备工作](#setup)中启用了追踪，请到 [LangSmith](https://smith.langchain.com/?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-deep-agent-from-scratch) 打开这次运行。你应该会看到一次面向 `visualizer` 的 `task` 调用、一次带有独立工具循环的子运行，以及返回给主管智能体的简短结果。

## 构建结果 {#what-you-built}

你已用下列中间件组装出一个定制智能体：

| 中间件 | 新增能力 |
| --- | --- |
| [文件系统中间件](https://reference.langchain.com/javascript/deepagents/middleware/createFilesystemMiddleware) + `LangSmithSandbox` | 隔离的文件系统和 `execute` 工具 |
| [摘要中间件](https://reference.langchain.com/javascript/langchain/index/summarizationMiddleware) | 自动压缩上下文 |
| [技能中间件](https://reference.langchain.com/javascript/deepagents/middleware/createSkillsMiddleware) | 按需加载领域知识 |
| [待办列表中间件](https://reference.langchain.com/javascript/langchain/index/todoListMiddleware) + [子智能体中间件](https://reference.langchain.com/javascript/deepagents/middleware/createSubAgentMiddleware) | 可以并行执行任务的可视化子智能体 |

这和 [`createDeepAgent`](https://reference.langchain.com/javascript/deepagents/agent/createDeepAgent) 使用同一套基础组件。手动组装让你可以准确控制启用哪些能力。

你还可以查看[预置中间件](https://docs.langchain.com/oss/javascript/langchain/middleware/built-in.md)中的完整可组合能力清单，并参阅 [`createAgent` API 参考](https://reference.langchain.com/javascript/langchain/index/createAgent)了解所有配置选项。

若要使用预先组装的版本，请参阅[定制 Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/customization.md)。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/deep-agent-from-scratch.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
