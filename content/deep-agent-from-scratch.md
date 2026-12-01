---
title: Build a data analysis agent from scratch
titleZh: 从头构建数据分析智能体
source: https://docs.langchain.com/oss/python/langchain/deep-agent-from-scratch
status: translated
---

> ## 文档索引
> 完整文档索引见：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可从索引查找上游文档的所有页面。

# 从头构建数据分析智能体

> 使用 `create_agent` 和 Deep Agents 中间件，一步步构建数据分析智能体。

本指南使用 `create_agent` 和 Deep Agents 中间件（middleware），从最基本的结构开始搭建数据分析智能体（agent）。

`create_agent` 和 `create_deep_agent` 都能让你精细控制工具和记忆等组件。
主要区别在于，Deep Agents 已经内置任务规划、文件系统工具、子智能体等常用功能。
如果 Deep Agents 的默认运行框架（harness）不适合你的需求，可以按本指南从 `create_agent` 开始逐项组装。这样既能看清各组件带来的能力，也可以只选用符合场景需求的组件。

按本指南构建的智能体可以：

1. 接收 CSV 文件并进行分析。
2. 在隔离的沙箱中编写和执行 Python 代码。
3. 将数据可视化工作交给专用的子智能体。
4. 从技能文件加载数据分析方法。

最后组合出的组件与 `create_deep_agent` 默认组装的组件相同。

## 学习内容 {#what-you-will-learn}

每一步都会给同一个数据分析智能体增加一项能力：

| 步骤 | 缺少这一层的问题 | 新增能力 |
| - | - | - |
| 最简智能体 | 无 | 基础循环：只有模型和工具，无运行框架 |
| 沙箱与文件系统 | 智能体无法读取 CSV 或运行 Python | 提供隔离的[后端（backend）](https://docs.langchain.com/oss/python/deepagents/backends.md)、文件工具和执行工具 |
| 摘要 | 长会话超出上下文限制 | 自动压缩历史消息 |
| 技能 | 领域规则使系统提示词膨胀 | 通过[渐进式披露（progressive disclosure）](https://docs.langchain.com/oss/python/langchain/multi-agent/skills-sql-assistant.md)按需加载领域知识 |
| 子智能体 | 反复调整图表占用主线程 | 隔离的执行环境与并行委派 |

## 准备工作 {#setup}

**1. 安装软件包**

安装本教程所需的软件包：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install deepagents langsmith
```

**2. 配置 LangSmith API 密钥**

本教程使用 [`LangSmithSandbox`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox)。它通过 `SandboxClient` 创建沙箱，而客户端会读取环境变量 `LANGSMITH_API_KEY` 来向 LangSmith 验证身份，因此运行本教程需要 API 密钥。配置好 LangSmith 后，还可以查看智能体的执行追踪（trace）。

1. [注册免费账号](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-deep-agent-from-scratch)。可以用 Google、GitHub 或电子邮件注册。
2. 在 **Settings > API Keys（设置 > API 密钥）**中[创建 API 密钥](https://docs.langchain.com/langsmith/create-account-api-key.md)。
3. 将 LangSmith API 密钥导出为环境变量：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_API_KEY=...
```

4. 启用追踪。逐步添加各组件时，可以检查工具调用、中间件步骤和子智能体委派：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING=true
```

**3. 添加模型供应商的 API 密钥**

将代码示例所用模型供应商的 API 密钥导出为环境变量：

```bash Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export GOOGLE_API_KEY=...
```

```bash OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export OPENAI_API_KEY=...
```

```bash Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export ANTHROPIC_API_KEY=...
```

```bash OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export OPENROUTER_API_KEY=...
```

```bash Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export FIREWORKS_API_KEY=...
```

```bash Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export BASETEN_API_KEY=...
```

```bash Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Local: Ollama must be running on your machine
# Cloud: Set your Ollama API key for hosted inference
export OLLAMA_API_KEY=...
```

## 构建智能体 {#build-the-agent}

## 创建最简智能体 {#create-the-minimal-agent}

数据分析智能体需要的能力不止是对话循环，但可以先从基础版本做起：一个模型加一轮循环机制。

使用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 并指定要用的模型：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

agent = create_agent(model="google_genai:gemini-4-hydrogen", tools=[])
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

agent = create_agent(model="openai:gpt-6.1-sol", tools=[])
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

agent = create_agent(model="anthropic:claude-sonnet-5", tools=[])
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

agent = create_agent(model="openrouter:z-ai/glm-5.2", tools=[])
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

agent = create_agent(model="fireworks:accounts/fireworks/models/glm-5p2", tools=[])
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

agent = create_agent(model="baseten:zai-org/GLM-5.2", tools=[])
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent

agent = create_agent(model="ollama:north-mini-code-1.0", tools=[])
```

这个版本能运行，但智能体还没有文件系统，也无法执行代码。此时让它分析 CSV，它只能根据提示词猜测。接下来给它实际读取文件和执行代码的能力。

## 添加沙箱后端 {#add-a-sandbox-backend}

为了有效分析数据，智能体必须能对文件运行代码。这需要两样东西：

- 一个隔离的[沙箱（sandbox）](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)，供智能体存放文件并对其运行代码，同时避免它访问宿主机。

- 一个[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)，通过 [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware) 提供操作沙箱的文件系统工具（`read_file`、`write_file`、`edit_file`、`delete`、`glob`、`grep`）。由于 `LangSmithSandbox` 后端实现了沙箱协议，[`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware) 还会添加 `execute` 工具，使智能体能执行 Shell 命令。

文件存放在 [`LangSmithSandbox`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox) 中，命令也在其中运行。[`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware) 将这一环境以工具的形式提供给模型。以后更换后端时，同一个中间件也能与其他后端配合使用。

[`LangSmithSandbox`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox) 为智能体提供与宿主机隔离的环境，带有文件系统和用于运行 Shell 命令的 `execute` 工具。智能体可以安装软件包、编写脚本并运行它们，而不会影响宿主机。若要使用自定义镜像而不是默认运行环境，可以把 `snapshot_name` 或 `snapshot_id` 传给 `create_sandbox()`。详见[沙箱快照](https://docs.langchain.com/langsmith/sandbox-snapshots.md)。

将上一步的智能体替换为包含 [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware) 的版本：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.middleware import FilesystemMiddleware
from langsmith.sandbox import SandboxClient

client = SandboxClient()
sandbox = client.create_sandbox(name="langchain-docs", snapshot_name="docs-test-ci")
backend = LangSmithSandbox(sandbox=sandbox)

agent = create_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[],
    middleware=[FilesystemMiddleware(backend=backend)],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.middleware import FilesystemMiddleware
from langsmith.sandbox import SandboxClient

client = SandboxClient()
sandbox = client.create_sandbox(name="langchain-docs", snapshot_name="docs-test-ci")
backend = LangSmithSandbox(sandbox=sandbox)

agent = create_agent(
    model="openai:gpt-6.1-sol",
    tools=[],
    middleware=[FilesystemMiddleware(backend=backend)],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.middleware import FilesystemMiddleware
from langsmith.sandbox import SandboxClient

client = SandboxClient()
sandbox = client.create_sandbox(name="langchain-docs", snapshot_name="docs-test-ci")
backend = LangSmithSandbox(sandbox=sandbox)

agent = create_agent(
    model="anthropic:claude-sonnet-5",
    tools=[],
    middleware=[FilesystemMiddleware(backend=backend)],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.middleware import FilesystemMiddleware
from langsmith.sandbox import SandboxClient

client = SandboxClient()
sandbox = client.create_sandbox(name="langchain-docs", snapshot_name="docs-test-ci")
backend = LangSmithSandbox(sandbox=sandbox)

agent = create_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[],
    middleware=[FilesystemMiddleware(backend=backend)],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.middleware import FilesystemMiddleware
from langsmith.sandbox import SandboxClient

client = SandboxClient()
sandbox = client.create_sandbox(name="langchain-docs", snapshot_name="docs-test-ci")
backend = LangSmithSandbox(sandbox=sandbox)

agent = create_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[],
    middleware=[FilesystemMiddleware(backend=backend)],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.middleware import FilesystemMiddleware
from langsmith.sandbox import SandboxClient

client = SandboxClient()
sandbox = client.create_sandbox(name="langchain-docs", snapshot_name="docs-test-ci")
backend = LangSmithSandbox(sandbox=sandbox)

agent = create_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[],
    middleware=[FilesystemMiddleware(backend=backend)],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.middleware import FilesystemMiddleware
from langsmith.sandbox import SandboxClient

client = SandboxClient()
sandbox = client.create_sandbox(name="langchain-docs", snapshot_name="docs-test-ci")
backend = LangSmithSandbox(sandbox=sandbox)

agent = create_agent(
    model="ollama:north-mini-code-1.0",
    tools=[],
    middleware=[FilesystemMiddleware(backend=backend)],
)
```

沙箱的文件系统和你的电脑相互隔离。调用智能体之前，需先把它要用的文件上传到沙箱：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import csv
import io

rows = [
    ["Date", "Product", "Units", "Revenue"],
    ["2025-08-01", "Widget A", 10, 250],
    ["2025-08-02", "Widget B", 5, 125],
    ["2025-08-03", "Widget A", 7, 175],
    ["2025-08-04", "Widget C", 3, 90],
]
buf = io.StringIO()
csv.writer(buf).writerows(rows)
backend.upload_files([("/sales.csv", buf.getvalue().encode())])

upload_stream = agent.stream_events(
    {
        "messages": [
            {
                "role": "user",
                "content": (
                    "Read /sales.csv and summarize total revenue by product in one "
                    "sentence. Do not run shell commands."
                ),
            }
        ]
    },
    version="v3",
    config={"recursion_limit": 8},
)
for item in upload_stream.messages:
    print(item.text)
upload_stream.output
```

> [!NOTE]
>
> 使用 [`LangSmithSandbox`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox) 时，上传路径必须是 POSIX 绝对路径，例如 `/sales.csv`。相对路径（如 `sales.csv`）会触发 `invalid_path` 错误，文件不会写入沙箱。

将此前各步骤的代码合并成一个脚本并运行：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
python analyze_sales.py
```

首次运行时，LangSmith 会创建沙箱，可能需要几秒。脚本会上传 `sales.csv`，流式传回执行过程，并在收到消息时逐条输出智能体的消息。你应能看到样本销售数据的分析，如各产品的收入、销量最高的商品和简短的趋势说明。具体措辞会因模型当次运行而异。

在 [LangSmith](https://smith.langchain.com/?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-deep-agent-from-scratch) 中打开这次运行，观察智能体如何在回复前使用文件系统工具，例如 `read_file`；若在沙箱中运行了 Python，也会使用 `execute`。

## 添加上下文管理 {#add-context-management}

完成第 2 步后，每个工具结果都会留在消息历史中。实际分析时，多个图表、失败的脚本和大量 `read_file` 输出都会迅速占满上下文窗口。

当历史过长时，[`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware) 会压缩较早的对话轮次。这样，智能体可以继续工作，无需手动删减消息。第一次分析 `sales.csv` 时作用不大，但对“再按产品拆分并绘制每月趋势”之类的追问很有用。

在第 2 步的智能体的中间件列表中加入 [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware)：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SummarizationMiddleware

model = "google_genai:gemini-4-hydrogen"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
    ],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SummarizationMiddleware

model = "openai:gpt-6.1-sol"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
    ],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SummarizationMiddleware

model = "anthropic:claude-sonnet-5"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
    ],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SummarizationMiddleware

model = "openrouter:z-ai/glm-5.2"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
    ],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SummarizationMiddleware

model = "fireworks:accounts/fireworks/models/glm-5p2"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
    ],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SummarizationMiddleware

model = "baseten:zai-org/GLM-5.2"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
    ],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SummarizationMiddleware

model = "ollama:north-mini-code-1.0"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
    ],
)
```

进行一次多轮会话，看看摘要如何发挥作用。第一次分析后，提几个需要再次读文件或运行脚本的追问。然后在 LangSmith 中查看后续模型调用之前是否出现了摘要步骤。详见[上下文工程](https://docs.langchain.com/oss/python/langchain/context-engineering.md)。

## 添加技能 {#add-skills}

[技能（skills）](https://docs.langchain.com/oss/python/langchain/multi-agent/skills-sql-assistant.md)通过渐进式披露，让智能体按需获取领域知识。技能可以包含多步骤工作流、规则和惯例。把这些信息放进技能后，默认不必塞进系统提示词，只有任务确实用到时才消耗相应的词元（token）。

智能体启动时只看到各技能的轻量元数据。任务需要某项技能时，才按需加载完整的技能文件。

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

这个技能文件介绍如何制作可视化图表。

使用 [`LangSmithSandbox`](https://reference.langchain.com/python/deepagents/backends/langsmith/LangSmithSandbox) 时，技能路径指向沙箱内的文件系统，而不是本机。在配置 [`SkillsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware) 之前，先上传本地的 `skills/` 目录：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from pathlib import Path

skills_dir = (Path(__file__).resolve().parent / "skills").resolve()
skill_files: list[tuple[str, bytes]] = []
for path in sorted(skills_dir.rglob("*")):
    if not path.is_file():
        continue
    rel = path.resolve().relative_to(skills_dir)
    skill_files.append((f"/skills/{rel.as_posix()}", path.read_bytes()))
backend.upload_files(skill_files)
```

然后加入 [`SkillsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware)，创建能使用这些技能的智能体：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SkillsMiddleware, SummarizationMiddleware

model = "google_genai:gemini-4-hydrogen"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
    ],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SkillsMiddleware, SummarizationMiddleware

model = "openai:gpt-6.1-sol"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
    ],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SkillsMiddleware, SummarizationMiddleware

model = "anthropic:claude-sonnet-5"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
    ],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SkillsMiddleware, SummarizationMiddleware

model = "openrouter:z-ai/glm-5.2"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
    ],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SkillsMiddleware, SummarizationMiddleware

model = "fireworks:accounts/fireworks/models/glm-5p2"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
    ],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SkillsMiddleware, SummarizationMiddleware

model = "baseten:zai-org/GLM-5.2"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
    ],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.middleware import FilesystemMiddleware, SkillsMiddleware, SummarizationMiddleware

model = "ollama:north-mini-code-1.0"

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
    ],
)
```

可以试着提示：“请用我们的 pandas 模式分析 sales.csv。” 智能体需要绘图或报告指导时会加载该技能。如果换一个不需要该技能的问题，就不会加载。

## 添加可视化子智能体 {#add-a-visualization-subagent}

有些任务会产生大量中间输出，例如脚本草稿、失败的运行和文件读取结果。把这些放进同一线程，会挤占主智能体的上下文。[子智能体（subagent）](https://docs.langchain.com/oss/python/deepagents/subagents.md)使用独立的上下文窗口，负责监督的主智能体只接收结果，无需看到过程中的每次工具调用。这样既能把主线程留给分析，也能给之后的追问保留空间。

绘图就是适合交给子智能体的任务。图表完成前可能需要多次修改 Python 脚本、安装软件包和读取报错。下面的 `visualizer` 子智能体可以独立处理这些工作，主智能体则继续规划与分析。借助 [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware)，主智能体可以并行委派绘图任务，不必等待每张图表完成。

在第 4 步的智能体中添加 [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware) 和 [`SubAgentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware)：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import SubAgent
from deepagents.middleware import (
    FilesystemMiddleware,
    SkillsMiddleware,
    SubAgentMiddleware,
    SummarizationMiddleware,
)
from langchain.agents.middleware import TodoListMiddleware

model = "google_genai:gemini-4-hydrogen"

visualizer: SubAgent = {
    "name": "visualizer",
    "description": "Generates charts and visualizations from data files in the sandbox.",
    "system_prompt": "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
    "tools": [],
    "model": model,
}

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
        TodoListMiddleware(),
        SubAgentMiddleware(backend=backend, subagents=[visualizer]),
    ],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import SubAgent
from deepagents.middleware import (
    FilesystemMiddleware,
    SkillsMiddleware,
    SubAgentMiddleware,
    SummarizationMiddleware,
)
from langchain.agents.middleware import TodoListMiddleware

model = "openai:gpt-6.1-sol"

visualizer: SubAgent = {
    "name": "visualizer",
    "description": "Generates charts and visualizations from data files in the sandbox.",
    "system_prompt": "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
    "tools": [],
    "model": model,
}

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
        TodoListMiddleware(),
        SubAgentMiddleware(backend=backend, subagents=[visualizer]),
    ],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import SubAgent
from deepagents.middleware import (
    FilesystemMiddleware,
    SkillsMiddleware,
    SubAgentMiddleware,
    SummarizationMiddleware,
)
from langchain.agents.middleware import TodoListMiddleware

model = "anthropic:claude-sonnet-5"

visualizer: SubAgent = {
    "name": "visualizer",
    "description": "Generates charts and visualizations from data files in the sandbox.",
    "system_prompt": "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
    "tools": [],
    "model": model,
}

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
        TodoListMiddleware(),
        SubAgentMiddleware(backend=backend, subagents=[visualizer]),
    ],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import SubAgent
from deepagents.middleware import (
    FilesystemMiddleware,
    SkillsMiddleware,
    SubAgentMiddleware,
    SummarizationMiddleware,
)
from langchain.agents.middleware import TodoListMiddleware

model = "openrouter:z-ai/glm-5.2"

visualizer: SubAgent = {
    "name": "visualizer",
    "description": "Generates charts and visualizations from data files in the sandbox.",
    "system_prompt": "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
    "tools": [],
    "model": model,
}

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
        TodoListMiddleware(),
        SubAgentMiddleware(backend=backend, subagents=[visualizer]),
    ],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import SubAgent
from deepagents.middleware import (
    FilesystemMiddleware,
    SkillsMiddleware,
    SubAgentMiddleware,
    SummarizationMiddleware,
)
from langchain.agents.middleware import TodoListMiddleware

model = "fireworks:accounts/fireworks/models/glm-5p2"

visualizer: SubAgent = {
    "name": "visualizer",
    "description": "Generates charts and visualizations from data files in the sandbox.",
    "system_prompt": "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
    "tools": [],
    "model": model,
}

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
        TodoListMiddleware(),
        SubAgentMiddleware(backend=backend, subagents=[visualizer]),
    ],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import SubAgent
from deepagents.middleware import (
    FilesystemMiddleware,
    SkillsMiddleware,
    SubAgentMiddleware,
    SummarizationMiddleware,
)
from langchain.agents.middleware import TodoListMiddleware

model = "baseten:zai-org/GLM-5.2"

visualizer: SubAgent = {
    "name": "visualizer",
    "description": "Generates charts and visualizations from data files in the sandbox.",
    "system_prompt": "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
    "tools": [],
    "model": model,
}

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
        TodoListMiddleware(),
        SubAgentMiddleware(backend=backend, subagents=[visualizer]),
    ],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import SubAgent
from deepagents.middleware import (
    FilesystemMiddleware,
    SkillsMiddleware,
    SubAgentMiddleware,
    SummarizationMiddleware,
)
from langchain.agents.middleware import TodoListMiddleware

model = "ollama:north-mini-code-1.0"

visualizer: SubAgent = {
    "name": "visualizer",
    "description": "Generates charts and visualizations from data files in the sandbox.",
    "system_prompt": "You are a data visualization specialist. Write Python scripts using matplotlib and seaborn. Save all figures as PNG files.",
    "tools": [],
    "model": model,
}

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        FilesystemMiddleware(backend=backend),
        SummarizationMiddleware(model=model, backend=backend),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
        TodoListMiddleware(),
        SubAgentMiddleware(backend=backend, subagents=[visualizer]),
    ],
)
```

可以试试这样的提示：“分析 sales.csv，然后按产品绘制收入柱状图。” 主智能体负责分析和规划，通过 `task` 工具把绘图任务交给 `visualizer` 子智能体。

如果已按[准备工作](#setup)中的说明启用追踪，可以在 [LangSmith](https://smith.langchain.com/?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-deep-agent-from-scratch) 中打开这次运行。你应能看到对 `visualizer` 的 `task` 调用、带有独立工具循环的一次子运行，以及返回给主智能体的简短结果。

## 构建结果 {#what-you-built}

现在，你已经用以下中间件构建了一个自定义智能体：

| 中间件 | 提供的能力 |
| - | - |
| [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware) 与 `LangSmithSandbox` | 隔离的文件系统和 `execute` 工具 |
| [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware) | 自动压缩上下文 |
| [`SkillsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware) | 按需加载领域知识 |
| [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware) 与 [`SubAgentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware) | 并行运行的可视化子智能体 |

这些基础组件与 [`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 使用的相同。按照本教程手动组装，可以精确控制包含哪些组件。

详见[内置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md)中的可组合能力列表，以及 [`create_agent` API 参考](https://reference.langchain.com/python/langchain/agents/factory/create_agent)中的全部配置选项。

若要使用预组装版本，请参阅[定制 Deep Agents](https://docs.langchain.com/oss/python/deepagents/customization.md)。如需查阅使用 `create_deep_agent` 的完整示例，请参阅[数据分析](https://docs.langchain.com/oss/python/deepagents/data-analysis.md)。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/deep-agent-from-scratch.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
