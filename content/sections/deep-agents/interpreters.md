---
title: "Interpreters"
titleZh: "解释器"
source: "https://docs.langchain.com/oss/python/deepagents/interpreters"
descriptionZh: "在 Deep Agents 内运行轻量代码，以组合工具、编排子智能体和转换结构化数据。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 解释器

> 在 Deep Agents 内运行轻量代码，以组合工具、编排子智能体和转换结构化数据。

解释器在智能体循环内提供一个可编程的**内存工作区**。智能体编写代码完成任务，运行时执行代码并只返回相关结果。中间结果不会进入模型上下文。

[沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)让你用代码操作某个环境，例如运行命令、安装依赖和编辑文件。解释器则让你用代码组合工具、保留状态，以及决定哪些信息应返回给模型。

> [!WARNING]
>
> 解释器仍处于 [**Beta**](https://docs.langchain.com/oss/python/versioning.md) 阶段。API 和生命周期行为可能随版本变动。

> [!NOTE]
>
> 解释器要求 `langchain-quickjs>=0.3.0` 和 Python 3.11 或更高版本。

## 为什么使用解释器？ {#why-use-interpreters}

智能体的大部分工作在模型推理与工具调用之间交替进行。模型可以在一轮发出多个调用，但这批调用发出后就固定了。若要循环、按结果分支、重试失败的调用，或将一个调用的输出用作下一个调用的输入，都必须等模型再执行一轮，而且每项结果都会回到模型上下文。调用次数也由模型决定，因此让它将工作分派给数百个条目不太可靠，它可能只处理部分样本。

解释器用代码完成这些编排工作，让模型专注于决定*要做什么*，而不必推理每个中间步骤。

<Card title="程序化工具调用（PTC）" href="#programmatic-tool-calling-ptc" icon="external-link" rich>
在解释器代码中调用指定工具，可使用循环、重试、分支和并行批次。
</Card>

<Card title="动态子智能体" href="#dynamic-subagents" icon="external-link" rich>
从代码中调度子智能体，对大量输入执行并行分派、验证和递归工作流。
</Card>

<Card title="保留工作状态" href="#how-interpreters-work" icon="external-link" rich>
将中间值保存在运行时状态中，避免占满模型上下文。
</Card>

<Card title="确定性转换" href="#how-interpreters-work" icon="external-link" rich>
对结构化数据进行排序、分组、解析、校验、评分和聚合，无需模型再执行一轮。
</Card>

## 选择合适的模式 {#choose-a-pattern}

若要在智能体循环内部运行代码，例如组合工具、保留状态和控制模型收到的结果，请使用解释器。

若要对某个环境运行代码，例如执行 Shell 命令、安装包、运行测试、编辑文件系统和进行操作系统级执行，请使用[沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)。

| 需求 | 选用方式 |
| - | - |
| 一两个简单的外部调用 | 普通工具调用 |
| 纯内存 JavaScript，例如循环、分支、重试或数据转换，不使用外部工具 | 解释器 |
| 在代码中编排大量外部工具调用（需要 [PTC](#programmatic-tool-calling-ptc)） | 启用了[程序化工具调用（PTC）](#programmatic-tool-calling-ptc)的解释器 |
| 大量可独立完成的工作、多个视角，或对大量输入进行递归分析 | 使用[动态子智能体](https://docs.langchain.com/oss/python/deepagents/dynamic-subagents.md)的解释器 |
| Shell 命令、安装包、测试或完整访问操作系统文件系统 | [沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md) |

## 快速开始 {#quickstart}

安装 QuickJS 中间件包，然后通过 `create_deep_agent` 的 `middleware` 参数添加解释器中间件。

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U "deepagents[quickjs]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add "deepagents[quickjs]"
```

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    middleware=[CodeInterpreterMiddleware()],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    middleware=[CodeInterpreterMiddleware()],
)
```

## 解释器如何工作 {#how-interpreters-work}

中间件为智能体添加 `eval` 工具。需要时，智能体写入 JavaScript 并调用 `eval`；你无需直接调用解释器。该工具在 QuickJS 上下文中运行代码，变量能否跨 `eval` 调用保留取决于持久化模式 `mode`。它会捕获 `console.log`、`console.warn` 和 `console.error`，并返回最后一个表达式的结果。

智能体可以编写类似以下的代码：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const rows = [
  { team: "alpha", score: 8 },
  { team: "beta", score: 13 },
  { team: "alpha", score: 21 },
];

const totals = rows.reduce((acc, row) => {
  acc[row.team] = (acc[row.team] ?? 0) + row.score;
  console.log(`${row.team} score: ${acc[row.team]}`);
  return acc;
}, {});

totals;
```

默认模式（`mode="thread"`）下，解释器状态会在同一线程内跨轮次保留。有关 `mode` 选项和快照生命周期，见[持久化](#persistence)。

代码在轻量级 JavaScript 运行时 [**QuickJS**](https://github.com/quickjs-ng/quickjs) 中运行。默认情况下，解释器代码无法访问宿主的文件系统、网络、Shell、包管理器或时钟。它只能进行计算、保留状态，以及写入 `console.log`、`console.warn` 或 `console.error`。

有两种显式的桥接机制可以扩展能力：

* **工具**：通过[程序化工具调用（PTC）](#programmatic-tool-calling-ptc)提供。在 `tools` 命名空间下，以异步函数公开允许列表中的工具。这些工具既可以是智能体自身的工具，也可以是你定义并传入的独立工具。
* **子智能体**：通过[动态子智能体](https://docs.langchain.com/oss/python/deepagents/dynamic-subagents.md)提供。智能体已配置子智能体时，解释器会公开全局函数 `task()`，用于在代码中进行调度。

程序化工具调用在[启用](#enable-ptc)之前处于关闭状态。只要智能体拥有子智能体，默认就可以通过 `task()` 进行调度，也可以关闭该功能。除此以外，没有其他能力可以跨越 QuickJS 边界。

## 程序化工具调用（PTC） {#programmatic-tool-calling-ptc}

程序化工具调用（PTC）在解释器的全局命名空间 `tools` 下公开指定的智能体工具。不必让模型发出一次调用、等待结果再决定下一次调用，智能体可以编写代码，在循环、分支、重试或并行批次中调用工具。

当中间结果只供下一步使用时，这尤其有用：解释器会先筛选或聚合中间结果，再将必要内容返回模型，减少多步骤工作流的 token 用量。这一功能由中间件实现，不依赖某个提供商专用的工具调用 API，也不绑定某个模型。

中间件在 `tools` 下将允许列表中的每个工具公开为异步函数。智能体使用 `await` 调用工具，在代码中处理结果。模型只能看到最终的解释器输出，而不是各个中间值。工具名会转换为小驼峰命名，输入对象仍遵循工具本身的模式，例如名为 `web_search` 的工具会变成 `tools.webSearch(...)`：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const result: string = await tools.webSearch({
  query: "deepagents interpreters",
});
```

### 启用 PTC {#enable-ptc}

通过显式的允许列表启用 PTC：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[CodeInterpreterMiddleware(ptc=["web_search"])],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    middleware=[CodeInterpreterMiddleware(ptc=["web_search"])],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    middleware=[CodeInterpreterMiddleware(ptc=["web_search"])],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    middleware=[CodeInterpreterMiddleware(ptc=["web_search"])],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    middleware=[CodeInterpreterMiddleware(ptc=["web_search"])],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    middleware=[CodeInterpreterMiddleware(ptc=["web_search"])],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    middleware=[CodeInterpreterMiddleware(ptc=["web_search"])],
)
```

启用 PTC 后，智能体可以在解释器代码中调用允许列表中的工具。本例会并行搜索几个主题，合并结果后再返回给模型：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const topics = ["retrieval", "memory", "evaluation"];

const results = await Promise.all(
  topics.map((topic) =>
    tools.webSearch({ query: `${topic} best practices 2025` }),
  ),
);

results.join("\n\n");
```

> [!WARNING]
>
> 目前，PTC 调用通过解释器桥接机制执行，不经过普通工具调用路径，因此 `interrupt_on` 审批工作流不会逐次应用到 PTC 工具调用。

## 动态子智能体 {#dynamic-subagents}

以下概述说明何时使用动态子智能体，并给出一个最小的 `task()` 模式。有关配置、编排示例、工作流触发方式和安全说明，请参阅[动态子智能体](https://docs.langchain.com/oss/python/deepagents/dynamic-subagents.md)。

动态子智能体允许解释器在代码中用内置的全局函数 `task()` 调度已经配置的[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)。如果某项任务包含许多独立工作，例如审查目录中的每个文件或分类一批工单，就可以用循环分派工作并汇总结果。

动态子智能体适用于以下场景：

* **并行分派并汇总**：为许多条目并行执行同类工作，再合并结果。
* **验证**：把发现交给独立的验证子智能体，只保留得到证实的结果。
* **递归工作流**：将当前处理的数据保存在解释器变量中，选择片段，调用子智能体，再逐步完善结果。

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const paths = ["src/auth.ts", "src/routes/api.ts"];

const reviews = await Promise.all(
  paths.map((path) =>
    task({
      description: `Review ${path} for authentication issues`,
      subagentType: "reviewer",
    }),
  ),
);

reviews.join("\n\n");
```

## 持久化 {#persistence}

通过 `CodeInterpreterMiddleware` 的 `mode` 参数控制状态能否跨轮次保留：

* **`"thread"`**（默认）：状态跨 `eval` 调用及智能体轮次保留。中间件在每轮结束后保存解释器状态快照，下一轮开始前再恢复。
* **`"turn"`**：同一轮智能体执行中的多个 `eval` 调用可以共享状态，下一轮重置。
* **`"call"`**：每次 `eval` 都在新的 REPL 中运行，不沿用之前的状态。

使用 `mode="thread"` 时，快照是解释器内存中 JavaScript 状态的序列化副本，涉及智能体完成代码运行时的全局值、变量、函数和导入模块。跨对话轮次的生命周期如下：

1. 一轮开始，中间件恢复此线程最近的解释器快照。
2. 智能体调用 `eval` 一次或多次。这些调用共用一个实时上下文，中间件不会在调用之间保存快照。
3. 本轮结束，中间件将更新后的快照写入图状态。
4. 下一轮从该快照恢复，不使用空白运行时。

> [!NOTE]
>
> 快照只保留可序列化的数据。函数、类和其他不可序列化的运行时对象会在恢复后变成不可访问的对象。尝试访问会抛出类似 `Value for 'fn' was not restored because it is not serializable (type: function).` 的错误。

快照仅保留解释器的内存，不保留外部操作的效果。若解释器代码通过 PTC 调用了工具，恢复以前的快照不会撤销该工具调用产生的副作用，仅会恢复记录或处理结果的解释器变量。

跨轮次持久化不需要检查点保存器：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[
        CodeInterpreterMiddleware(
            mode="thread",  # Default
        )
    ],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    middleware=[
        CodeInterpreterMiddleware(
            mode="thread",  # Default
        )
    ],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    middleware=[
        CodeInterpreterMiddleware(
            mode="thread",  # Default
        )
    ],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    middleware=[
        CodeInterpreterMiddleware(
            mode="thread",  # Default
        )
    ],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    middleware=[
        CodeInterpreterMiddleware(
            mode="thread",  # Default
        )
    ],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    middleware=[
        CodeInterpreterMiddleware(
            mode="thread",  # Default
        )
    ],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    middleware=[
        CodeInterpreterMiddleware(
            mode="thread",  # Default
        )
    ],
)
```

解释器快照存放在图状态中，[检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers.md)也会将其记录在检查点历史中。需要持久化线程或[时间旅行](https://docs.langchain.com/oss/python/langgraph/use-time-travel.md)时，请添加检查点保存器：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware
from langgraph.checkpoint.memory import MemorySaver

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    checkpointer=MemorySaver(),
    middleware=[CodeInterpreterMiddleware(mode="thread")],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware
from langgraph.checkpoint.memory import MemorySaver

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    checkpointer=MemorySaver(),
    middleware=[CodeInterpreterMiddleware(mode="thread")],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware
from langgraph.checkpoint.memory import MemorySaver

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    checkpointer=MemorySaver(),
    middleware=[CodeInterpreterMiddleware(mode="thread")],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware
from langgraph.checkpoint.memory import MemorySaver

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    checkpointer=MemorySaver(),
    middleware=[CodeInterpreterMiddleware(mode="thread")],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware
from langgraph.checkpoint.memory import MemorySaver

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    checkpointer=MemorySaver(),
    middleware=[CodeInterpreterMiddleware(mode="thread")],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware
from langgraph.checkpoint.memory import MemorySaver

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    checkpointer=MemorySaver(),
    middleware=[CodeInterpreterMiddleware(mode="thread")],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain_quickjs import CodeInterpreterMiddleware
from langgraph.checkpoint.memory import MemorySaver

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    checkpointer=MemorySaver(),
    middleware=[CodeInterpreterMiddleware(mode="thread")],
)
```

设置 `mode="turn"` 可让解释器状态仅在同一轮中保留；设置 `mode="call"` 则让每次 `eval` 使用全新的 REPL。

## 安全 {#security}

解释器使用 QuickJS 在默认严格隔离的条件下运行不受信任的 JavaScript。请将其视为有明确作用范围的解释器运行时，而不是完整的生产级沙箱后端。

通过 PTC 公开的每个工具，都是解释器代码可使用的外部能力。请将 PTC 允许列表视为权限边界：仅公开智能体需要的工具。除非明确希望允许某项行为，否则不要接入能够广泛访问敏感系统、花钱、修改数据或不受限制访问网络的工具。

| 能力 | 默认可用 | 如何开放 |
| - | - | - |
| 执行 JavaScript | 是 | 添加解释器中间件 |
| 顶层 `await` | 是 | 在解释器代码中使用 Promise |
| 捕获 `console.log`、`warn` 和 `error` | 是 | 使用 `capture_console=False` 禁用 |
| 智能体工具 | 否 | 添加 PTC 允许列表 |
| 访问文件系统 | 否 | 通过 PTC 允许列表添加[内置文件系统工具](https://docs.langchain.com/oss/python/deepagents/overview.md#virtual-filesystem-access) |
| 访问网络 | 否 | 通过 PTC 开放特定的网络工具 |
| 访问系统时间或日期时间 | 否 | 有需要时，明确开放一个时间工具 |
| Shell 命令、安装包、测试和操作系统级执行 | 否 | 使用[沙箱后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md) |

> [!NOTE]
>
> **代码执行方式**
>
> 解释器代码运行于 [`quickjs-rs`](https://github.com/langchain-ai/quickjs-rs) 提供的 QuickJS 中，QuickJS 被编译为 WebAssembly。WebAssembly 沙箱是隔离边界：JavaScript 在来宾的线性内存中执行，无法读写宿主进程内存。每个 LangGraph 线程拥有独立的 WebAssembly 实例，因此一个线程中的解释器状态无法访问另一个线程。
>
> 沙箱通过 [wasmtime](https://wasmtime.dev/) 在宿主进程内运行，因此 wasmtime 本身的漏洞是余下可能跨出沙箱的风险。请保持 `wasmtime` 更新。若多租户负载可能包含恶意代码，还应在隔离的工作进程或容器中运行智能体。详见 `quickjs-rs` 的[安全指南](https://github.com/langchain-ai/quickjs-rs#security)。
>
> 沙箱隔离的是引擎，不能限制你主动授予的外部能力。解释器代码可以调用所有通过桥接开放的工具，因此应尽量缩小 PTC 允许列表。

## 配置 {#configuration}

`CodeInterpreterMiddleware` 接受以下选项：

| 关键字参数 | 默认值 | 用途 |
| - | - | - |
| `memory_limit` | `64 * 1024 * 1024`（64 MB） | 限制每个线程的 QuickJS 堆内存。 |
| `timeout` | `5.0` | 每次 `eval` 调用的超时限制，单位为秒。 |
| `tool_name` | `"eval"` | 向模型公开的解释器工具名称。 |
| `capture_console` | `True` | 在工具响应内捕获 `console.log`、`console.warn` 和 `console.error`。设为 `False` 可丢弃控制台输出。 |
| `max_result_chars` | `4000` | 将返回给模型的结果、错误和标准输出文本截断到指定的最大字符数。 |
| `ptc` | `None` | 在解释器中通过 `tools.*` 公开的工具名称或 `BaseTool` 实例的允许列表。省略即禁用。见[启用 PTC](#enable-ptc)。 |
| `max_ptc_calls` | `256` | 每次 `eval` 允许执行的 `tools.*` 调用总数。仅在可信环境中设为 `None`。见[程序化工具调用（PTC）](#programmatic-tool-calling-ptc)和[安全](#security)。 |
| `subagents` | `True` | 如果智能体有子智能体，则提供内置的全局函数 `task()`。设为 `False` 后，必须通过普通的 `task` 工具调度。见[动态子智能体](#dynamic-subagents)。 |
| `mode` | `"thread"` | 控制解释器的持久化方式：`"thread"`（跨轮次）、`"turn"`（同一轮内）或 `"call"`（每次 `eval` 使用新的 REPL）。见[持久化](#persistence)。 |
| `max_snapshot_bytes` | `None` | 丢弃大于该字节限制的快照。默认采用 `memory_limit`。见[持久化](#persistence)。 |

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/interpreters.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
