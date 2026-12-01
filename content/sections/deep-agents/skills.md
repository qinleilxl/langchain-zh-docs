---
title: "Skills"
titleZh: "技能"
source: "https://docs.langchain.com/oss/python/deepagents/skills"
descriptionZh: "了解如何使用技能扩展深度智能体的能力"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 技能

> 了解如何使用技能扩展深度智能体的能力

技能把工作流程、最佳实践、脚本、参考文档和模板等领域知识打包成可复用的目录。智能体启动时只读取内容摘要，随后只在相关任务中查找并读取其中的文件。

技能只在启动时加载摘要，等任务需要时再读取完整说明，以免上下文不断膨胀。技能可以在不同智能体和项目之间共享，也可以在同一个智能体中组合使用，每项技能负责一种不同的能力。

> [!TIP]
>
> 如果你想直接使用现成技能，提高智能体处理 LangChain 生态系统相关任务的表现，请参阅 [LangChain Skills](https://github.com/langchain-ai/langchain-skills) 仓库。

## 使用方法 {#usage}

**1. 创建顶层技能目录**

创建一个目录，用来存放项目的所有技能，例如后端根目录下的 `skills/`。

**2. 在技能目录中为每项技能创建一个子目录**

每项技能对应一个包含 `SKILL.md` 的目录。这个 Markdown 文件以 YAML [前置元数据](#frontmatter-fields)（`name` 和 `description`）开头，后接技能激活后智能体应该遵循的说明。技能目录还可以包含脚本、参考文档和模板等辅助文件。

**skills**

**langgraph-docs**

**SKILL.md**

**scripts**

**fetch\_docs.py**

**references**

**api-patterns.md**

**style-guide.md**

**assets**

**report-template.md**

**schema.json**

深度智能体的技能遵循 [Agent Skills 规范](https://agentskills.io/specification)。

**3. 添加带有 YAML 前置元数据和说明的 `SKILL.md` 文件**

`SKILL.md` 以 YAML [前置元数据](#frontmatter-fields) 开头，后接 Markdown 格式的说明：

```md theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
---
name: langgraph-docs
description: Use this skill for requests related to LangGraph in order to fetch relevant documentation to provide accurate, up-to-date guidance.
---

# langgraph-docs

## Overview

This skill explains how to access LangGraph documentation to help answer questions and guide implementation.

## Instructions

### 1. Fetch the documentation index

Use the fetch_url tool to read the following URL:
https://docs.langchain.com/llms.txt

This provides a structured list of all available documentation with descriptions.

### 2. Select relevant documentation

Based on the question, identify 2-4 most relevant documentation URLs from the index. Prioritize:

- Specific how-to guides for implementation questions
- Core concept pages for understanding questions
- Tutorials for end-to-end examples
- Reference docs for API details

### 3. Fetch and synthesize

Use the fetch_url tool to read the selected documentation URLs, then answer the user's question. Give a direct answer first, include the minimum necessary context, and link to the source pages rather than quoting long passages.
```

> [!NOTE]
>
> 在 `SKILL.md` 中引用[辅助资源](#add-supporting-resources)，并描述各文件的内容和使用时机。智能体会根据技能说明中的引用找到这些文件。

**4. 创建智能体时传入技能路径**

创建智能体时，用 `skills` 参数传入顶层技能目录的路径：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.filesystem import FilesystemBackend

backend = FilesystemBackend(root_dir="./my-project")

agent = create_deep_agent(
    model="anthropic:claude-sonnet-4-6",
    backend=backend,
    skills=["./my-project/skills/"],
)
```

本示例使用 `FilesystemBackend` 从磁盘加载技能。有关其他存储选项（包括从远程来源加载技能），请参阅[后端与远程技能加载](#backends-and-remote-skill-loading)。

每个来源路径都应指向一个包含技能子目录的目录。若路径直接指向含有 `SKILL.md` 的单项技能目录，则不会加载该技能。

**skills** `list[str]`

技能来源路径列表。

路径须使用正斜杠，并相对于后端根目录。

* 省略时，不加载任何技能。
* 使用 `StateBackend`（默认）时，通过 `invoke(files={...})` 提供技能文件。用 `deepagents.backends.utils` 中的 `create_file_data()` 格式化文件内容；不支持直接传入字符串。
* 使用 `FilesystemBackend` 或 `StoreBackend` 时，先创建后端，调用 `backend.upload_files()` 添加技能文件，再将后端传入 `create_deep_agent`。使用 `FilesystemBackend` 时，设置 `virtual_mode=True`，将路径限制在 `root_dir` 之下。`root_dir` 下已有的技能文件可以直接加载，无须上传。

多处来源包含同名技能时，排在后面的来源会覆盖前面的来源。

> [!NOTE]
>
> 多处来源包含同名技能时，以 `skills` 数组中排在后面的来源为准。这让你可以按来源分层配置技能，例如用项目版本覆盖通用版本。

**5. 调用智能体**

通过 `invoke()` 将任务交给智能体。启动时，智能体从各技能的[前置元数据](#frontmatter-fields)读取 [`name`](#frontmatter-fields) 和 [`description`](#frontmatter-fields)，并把它们加入系统提示词。任务与某项技能的描述匹配时，智能体就读取该技能的 `SKILL.md` 并遵循其中的说明。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
result = agent.invoke(
    {"messages": [{"role": "user", "content": "What is LangGraph?"}]},
    config={"configurable": {"thread_id": "1"}},
)
```

## 技能如何工作 {#how-skills-work}

智能体承担的任务越复杂，所需的上下文就越多。一次把所有说明都放入系统提示词，会让无关信息占用 token；每个会话都手动提供同一套说明，也很难扩展。

> [!NOTE]
>
> 技能采用**渐进式呈现**：智能体分层加载技能信息，而不是一次全部加载。启动时只看到每项技能的名称和描述。调用技能时，才读取完整的 `SKILL.md` 说明。只有在说明明确要求时，才加载辅助文件。

技能分三个层级加载，仅在任务需要时进入下一层以获取更多细节：

| 层级 | 加载内容 | 加载时机 |
| - | - | - |
| **1. 元数据** | `SKILL.md` [前置元数据](#frontmatter-fields)中的 [`name`](#frontmatter-fields) 和 [`description`](#frontmatter-fields) | 智能体启动时，针对已配置的每项技能 |
| **2. 说明** | 完整的 `SKILL.md` 正文 | 调用技能时 |
| **3. 资源** | `scripts/`、`references/` 和 `assets/` 下的[辅助文件](#add-supporting-resources) | 调用技能后，在说明引用到这些文件时按需加载 |

下图展示了智能体在各阶段可在上下文中看到的内容。启动时，所有技能的第 1 层元数据都在系统提示词中；调用后，第 2 层说明才进入上下文；第 3 层文件仍存放在后端，直到调用后智能体实际读取它们。

![技能组件如何分别在启动和激活时进入智能体上下文](https://mintcdn.com/langchain-5e9cc07a/-Q4wgirblfw7Ioet/oss/images/deepagents/skills-composition.svg?fit=max\&auto=format\&n=-Q4wgirblfw7Ioet\&q=85\&s=9450c441ece57465053644ede8991271)

处理任务时，智能体分层加载技能信息：

![技能如何按元数据、说明和资源三个层级加载](https://mintcdn.com/langchain-5e9cc07a/-Q4wgirblfw7Ioet/oss/images/deepagents/skills-progressive-disclosure.svg?fit=max\&auto=format\&n=-Q4wgirblfw7Ioet\&q=85\&s=ba55587d858f5588bea425dc503e3246)

在 Deep Agents 中，传入 `skills` 后，[`SkillsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware) 会成为 [Deep Agents 中间件栈](https://docs.langchain.com/oss/python/deepagents/customization.md#deep-agents-stack)的一部分并处理前两层；第三层由大语言模型处理：

1. **发现**（第 1 层）：智能体启动时，中间件扫描配置的技能路径，解析各 `SKILL.md` 中的[前置元数据](#frontmatter-fields)，将 [`name`](#frontmatter-fields) 和 [`description`](#frontmatter-fields) 注入系统提示词。
2. **读取**（第 2 层）：智能体调用某项技能时，通过 `read_file` 读取 `SKILL.md` 的全部内容。
3. **执行**（第 3 层）：调用技能后，智能体遵循技能说明，仅按说明的要求读取辅助文件（脚本、参考资料和素材）。

要直接将技能说明提供给智能体，而不等它自行选中技能，请[固定该技能](#pin-skills)。

## 何时使用技能 {#when-to-use-skills}

如果你经常向智能体重复类似指令，尤其是步骤多而细的流程，可以把这些指令整理成技能。以后遇到类似任务，智能体就会知道怎么做。

> [!TIP]
>
> 你也可以让智能体为刚完成的任务编写一项技能。

技能尤其适用于：

* **分步工作流程**：需要按顺序完成多个步骤的流程，例如操作指南。
* **特定领域的知识**：告诉智能体应如何用工具完成流程，例如应从哪里获取信息，或可以查阅哪些辅助资料和脚本。
* **含可执行代码的说明**：把流程与智能体可运行的脚本或模块打包，让它执行经过测试的逻辑，而无需每次都重新生成代码。参见[执行代码与技能](#execute-code-with-skills)。
* **准则**：规定保障质量所需的约束，例如使用指定格式、遵循风格指南或始终运行测试。

## 编写易用的技能 {#write-effective-skills}

[Agent Skills 规范](https://agentskills.io/specification)提供了技能的编写指引，以便智能体可靠地发现和激活技能。以下建议在其基础上补充了 Deep Agents 中的实用做法。

**保持[前置元数据](#frontmatter-fields)简洁**，并将 `SKILL.md` 正文控制在 5,000 个 token 以内。每项技能的前置元数据都会在[发现](#how-skills-work)时加入系统提示词，而正文仅在激活时读取。让这两层都保持精简，既能配置多项技能，也不至于挤满上下文窗口。

**写明具体用途。** 在[发现](#how-skills-work)阶段，智能体只能看到 [`description`](#frontmatter-fields) 来判断技能是否适用。好的描述既说明技能能做什么，也说明何时应当激活它，并包含具体关键词：

```yaml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Good: specific about what and when
description: >-
  Extract text and tables from PDF files, fill PDF forms, and merge
  multiple PDFs. Use when working with PDF documents or when the user
  mentions PDFs, forms, or document extraction.

# Poor: too vague for reliable matching
description: Helps with PDFs.
```

如果多项技能涉及相近领域，请清楚区分它们的描述。描述重叠可能导致智能体选错技能，或者拿不准该选哪项，最终一个也不启用。如果两项技能的用途相近，不妨合并。

**让说明聚焦。** Agent Skills 规范建议将 `SKILL.md` 控制在 500 行以内。说明太长时，将详细资料移到[辅助资源文件](#add-supporting-resources)，并在主 `SKILL.md` 中引用这些文件：

**skills**

**data-pipeline**

**SKILL.md**

**references**

**schema-reference.md**

**error-codes.md**

只有说明明确要求时，智能体才会加载参考文件，从而让每层内容保持精简。从 `SKILL.md` 直接引用各辅助文件，不要让引用一层套一层，迫使智能体多次读取才能找到所需信息。

**组织智能体易于遵循的说明。** 在 `SKILL.md` 正文中写清楚：

* 多步骤流程的**逐步操作方法**
* 在不同方案中作出选择的**判断条件**
* **预期输入和输出示例**，以便智能体判断任务是否完成
* 智能体应处理或提示用户注意的**边界情况**

**控制技能数量。** 少量范围清晰的技能通常比大量用途重叠的技能效果更好。描述相似的技能越多，智能体越难选对。如果你有很多相关技能，可以考虑：

* 将相关能力合并为一项技能，为每个子任务设立独立小节。
* 使用参考文件，让主 `SKILL.md` 保持简洁，同时覆盖多个子任务。

> [!TIP]
>
> 使用 [`skills-ref` 校验工具](https://github.com/agentskills/agentskills/tree/main/skills-ref) 检查 `SKILL.md` 的[前置元数据](#frontmatter-fields)是否符合 Agent Skills 规范规定的命名和格式。

## 添加辅助资源 {#add-supporting-resources}

除 `SKILL.md` 外，技能目录还可以包含其他文件或目录。[Agent Skills 规范](https://agentskills.io/specification)定义了三类常见的可选资源目录。Deep Agents 不会在发现或激活时加载这些文件。只有在 `SKILL.md` 说明有要求时，智能体才会读取或执行它们。

### `scripts/` {#scripts}

`scripts/` 目录包含智能体可以运行的可执行代码，例如 API 客户端、数据转换脚本和校验程序。脚本应当：

* 可独立运行，或明确说明所需依赖
* 提供有助于诊断问题的错误信息
* 妥善处理边界情况

所支持的语言取决于智能体环境，常见选项包括 Python、Bash 和 JavaScript 或 TypeScript。若需要执行脚本，而不是仅读取，请参阅[在技能中执行代码](#execute-code-with-skills)。如果智能体需要 shell，请使用[沙箱脚本](#sandbox-scripts)。

### `references/` {#references}

`references/` 目录包含智能体按需读取的补充文档。适合存放对任务有用、但不宜放进 `SKILL.md` 的详细材料，例如：

* `REFERENCE.md`：详细技术参考
* `FORMS.md`：表单模板或结构化数据格式
* 特定领域的文件（`finance.md`、`legal.md` 等）

每份参考文件最好只围绕一个主题。文件越小，加载时占用的上下文越少。

### `assets/` {#assets}

`assets/` 目录存放技能所用的静态资源，包括：

* 文档或配置模板
* 图片（示意图、示例）
* 数据文件（查找表、模式）

在 `SKILL.md` 正文中说明智能体应在什么情况下打开或复制这些素材。

### 在 `SKILL.md` 中引用文件 {#reference-files-from-skill-md}

引用辅助文件时，使用相对于技能根目录的路径：

```md theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
For API details, see the [reference guide](references/api-patterns.md).

To extract tables from a PDF, run:
scripts/extract.py
```

在引用旁说明各文件包含什么内容，以及何时使用。请让 `SKILL.md` 直接引用各辅助文件，不要让引用一层套一层，迫使智能体多次读取才能找到所需信息。

## 为技能添加工具 {#add-tools-to-skills}

技能可以提供自己的工具。智能体读取技能后才会看到这些工具，因此在任务需要之前，工具的模式定义不会占用提示词。

技能工具是 Deep Agents 的功能，不属于 [Agent Skills 规范](https://agentskills.io/specification)。Deep Agents 从规范中允许自由定义内容的 `metadata` 字段读取工具名称。这与规范的 `allowed-tools` 字段无关：后者用于预先批准工具，并不会添加工具。

> [!NOTE]
>
> 技能工具要求 `deepagents>=0.7.22`。

在技能前置元数据的 `metadata.include_tools` 中列出工具。这里不支持 YAML 列表，请使用以空格分隔的字符串。

```yaml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
name: linear
description: Triage and file Linear issues. Use when the user reports a bug or asks about the Linear backlog.
metadata:
  include_tools: list_issues create_issue
```

向 `create_deep_agent` 传入 `skills` 时，Deep Agents 会自动创建 `SkillsMiddleware`。要添加工具，请自行创建中间件并通过 `middleware` 传入。将技能路径作为中间件的 `sources`、工具作为中间件的 `tools` 传入，而不是直接传给智能体：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.filesystem import FilesystemBackend
from deepagents.middleware import SkillsMiddleware
from langchain.tools import tool


@tool
def list_issues(team: str) -> str:
    """List open issues for a Linear team."""
    return f"{team}-101: Login page times out"


@tool
def create_issue(team: str, title: str) -> str:
    """Create a Linear issue and return its ID."""
    return f"{team}-102: {title}"


backend = FilesystemBackend(root_dir="./my-project", virtual_mode=True)

agent = create_deep_agent(
    model="anthropic:claude-sonnet-4-6",
    backend=backend,
    middleware=[
        SkillsMiddleware(
            backend=backend,
            sources=["/skills/"],
            tools=[list_issues, create_issue],
        ),
    ],
)
```

技能工具遵循以下规则：

* **读取后才可用。** 智能体必须先读取该技能的 `SKILL.md` 才能调用其工具。读取之前，即使模型猜对名称和参数，也会收到未知工具错误。
* 如果[摘要压缩](https://docs.langchain.com/oss/python/deepagents/context-engineering.md#summarization)从对话中移除了技能读取记录，工具将不可用，直到智能体重新读取技能。
* [固定技能](#pin-skills)与读取其 `SKILL.md` 一样会启用技能工具。工具会一直可用，直到摘要压缩移除固定技能的消息。

> [!NOTE]
>
> 模型如果支持在对话中途添加新工具，Deep Agents 会在读取后添加技能工具，从而保留提示词缓存。对其他模型，Deep Agents 会将工具加进请求的 `tools`，使缓存失效。参见 [Anthropic](https://docs.langchain.com/oss/python/integrations/chat/anthropic#change-tools-mid-conversation) 和 [OpenAI](https://docs.langchain.com/oss/python/integrations/chat/openai#add-tools-mid-conversation) 集成页面。

### 在运行时解析工具 {#resolve-tools-at-runtime}

`include_tools` 中的名称无须与工具自身的名称相同。例如，自动生成的名称 `mcp_linear_list_issues_ab12` 很难手写，而且不一定保持不变。

要把技能列出的名称映射到工具，请将解析函数作为中间件的 `tools` 传入。解析器收到 `include_tools` 中的每个名称和图的 `Runtime` 后，返回该名称对应的工具。

技能列出易读的名称：

```yaml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
metadata:
  include_tools: list_issues create_issue
```

解析器将每个名称映射为对应的工具：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.middleware import SkillsMiddleware
from langchain.tools import BaseTool
from langgraph.runtime import Runtime

# Real names like "mcp_linear_list_issues_ab12"
tools_by_name = {"list_issues": list_issues, "create_issue": create_issue}


def resolve_skill_tools(name: str, runtime: Runtime) -> list[BaseTool]:
    return [tools_by_name[name]] if name in tools_by_name else []


agent = create_deep_agent(
    model="anthropic:claude-sonnet-4-6",
    backend=backend,
    middleware=[
        SkillsMiddleware(
            backend=backend,
            sources=["/skills/"],
            tools=resolve_skill_tools,
        ),
    ],
)
```

一个名称也可以代表多个工具，例如某个 MCP 服务器上的全部工具。在技能中只需列出一个名称：

```yaml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
metadata:
  include_tools: linear
```

再将所有这些工具作为该名称的解析结果返回：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Every tool from the Linear MCP server
tools_by_integration = {"linear": linear_tools}


def resolve_skill_tools(name: str, runtime: Runtime) -> list[BaseTool]:
    return tools_by_integration.get(name, [])
```

解析器还接收图的 `Runtime`，因此可以根据[运行时上下文](https://docs.langchain.com/oss/python/deepagents/context-engineering.md#runtime-context)选择工具。例如，按用户查找工具：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from deepagents.middleware import SkillsMiddleware
from langchain.tools import BaseTool
from langgraph.runtime import Runtime


@dataclass
class Context:
    user_id: str


def resolve_skill_tools(name: str, runtime: Runtime[Context]) -> list[BaseTool]:
    if name != "linear":
        return []
    return linear_tools_for_user(runtime.context.user_id)


agent = create_deep_agent(
    model="anthropic:claude-sonnet-4-6",
    backend=backend,
    context_schema=Context,
    middleware=[
        SkillsMiddleware(
            backend=backend,
            sources=["/skills/"],
            tools=resolve_skill_tools,
        ),
    ],
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "File a bug: checkout button does nothing."}]},
    context=Context(user_id="user-123"),
)
```

编写解析器时：

* 保持解析器高效。智能体读取技能后，它会在每次模型调用时运行一次；以后每次调用该技能的工具之前，也会再运行一次。
* 解析器可以是异步的。使用异步解析器时，须用 `ainvoke` 等异步方法运行智能体。

### 让工具可以被搜索到 {#keep-a-tool-searchable}

传给 `SkillsMiddleware` 的工具仅能通过所属技能访问。借助 [`ProviderToolSearchMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search/ProviderToolSearchMiddleware)，模型可通过搜索发现带有 `extras={"defer_loading": True}` 标记的[延迟加载工具](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#provider-tool-search)。如果希望工具既可通过搜索找到，又能在读取技能时直接展示，请把它作为延迟加载工具传给智能体的 `tools` 参数。智能体读取技能后，即可直接看到它，无须搜索：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.middleware import SkillsMiddleware
from langchain.agents.middleware import ProviderToolSearchMiddleware
from langchain.tools import tool


@tool(extras={"defer_loading": True})
def create_issue(team: str, title: str) -> str:
    """Create a Linear issue and return its ID."""
    return f"{team}-102: {title}"


agent = create_deep_agent(
    model="anthropic:claude-sonnet-4-6",
    backend=backend,
    tools=[create_issue],
    middleware=[
        ProviderToolSearchMiddleware(),
        SkillsMiddleware(backend=backend, sources=["/skills/"]),
    ],
)
```

延迟加载的工具可在智能体读取技能前通过搜索找到并调用。

工具何时可用取决于传入的位置：

| 工具传入位置 | 智能体读取技能前 | 智能体读取技能后 |
| - | - | - |
| `SkillsMiddleware(tools=...)` | 不可见，调用会失败 | 可见 |
| 智能体的 `tools`，延迟加载 | 可通过提供商的工具搜索找到 | 无须搜索即可看到 |
| 智能体的 `tools` | 已可见，因此 `include_tools` 不产生额外效果 | 可见 |

如果技能列出智能体已有的工具（包括 `edit_file` 等内置工具），Deep Agents 会使用智能体原有的工具，而不会使用 `SkillsMiddleware` 中的同名工具。

## 后端与远程技能加载 {#backends-and-remote-skill-loading}

Deep Agents 支持多个后端，可根据技能文件的存储和管理方式选择：

* `StateBackend`：将文件存放在当前线程的 LangGraph 智能体状态中。
* `StoreBackend`：将文件持久化到 LangGraph store 中，支持跨线程使用。
* `FilesystemBackend`：在可配置的 `root_dir` 下直接读写磁盘文件。

> [tab] StateBackend
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StateBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.checkpoint.memory import MemorySaver
>
> checkpointer = MemorySaver()
> backend = StateBackend()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> skills_files = {
>     "/skills/langgraph-docs/SKILL.md": create_file_data(skill_content),
> }
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     backend=backend,
>     skills=["/skills/"],
>     checkpointer=checkpointer,
> )
>
> result = agent.invoke(
>     {
>         "messages": [{"role": "user", "content": "What is langgraph?"}],
>         # Seed the default StateBackend's in-state filesystem (virtual paths must start with "/").
>         "files": skills_files,
>     },
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```

> [tab] StoreBackend
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends import StoreBackend
> from langgraph.store.memory import InMemoryStore
>
> store = InMemoryStore()
> backend = StoreBackend(
>     namespace=lambda _rt: ("filesystem",),
>     store=store,
> )
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> backend.upload_files(
>     [("/skills/langgraph-docs/SKILL.md", skill_content.encode("utf-8"))]
> )
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=backend,
>     store=store,
>     skills=["/skills/"],
> )
>
> result = agent.invoke(
>     {"messages": [{"role": "user", "content": "What is langgraph?"}]},
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```

> [tab] FilesystemBackend
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from urllib.request import urlopen
> from deepagents import create_deep_agent
> from deepagents.backends.filesystem import FilesystemBackend
> from langgraph.checkpoint.memory import MemorySaver
>
> # Checkpointer is REQUIRED for human-in-the-loop
> checkpointer = MemorySaver()
>
> skill_url = "https://raw.githubusercontent.com/langchain-ai/deepagents/refs/heads/main/libs/code/examples/skills/langgraph-docs/SKILL.md"
> with urlopen(skill_url) as response:
>     skill_content = response.read().decode('utf-8')
>
> backend = FilesystemBackend(root_dir="/Users/user/{project}", virtual_mode=True)
> backend.upload_files(
>     [("/skills/langgraph-docs/SKILL.md", skill_content.encode("utf-8"))]
> )
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     backend=backend,
>     skills=["/skills/"],
>     interrupt_on={
>         "write_file": True,
>         "read_file": False,
>         "edit_file": True,
>     },
>     checkpointer=checkpointer,  # Required for filesystem operations!
> )
>
> result = agent.invoke(
>     {"messages": [{"role": "user", "content": "What is langgraph?"}]},
>     config={"configurable": {"thread_id": "12345"}},
> )
> ```

## 技能的可用范围 {#skill-availability}

并非每次运行都需要全部技能。要控制智能体能看到哪些技能，可以选择传入 `skills` 的路径，将这些路径解析到按上下文隔离的存储位置，或组合多个技能来源。上下文可以来自请求处理函数、鉴权声明、图工厂、部署配置或其他应用逻辑。

### 按上下文选择技能 {#select-skills-by-context}

创建智能体前先确定 `skills` 数组。如果技能存放在同一处，但应用需要根据当前角色、租户、用户或请求类型选用不同路径，就可以采用这种方式：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

SKILLS_BY_ROLE = {
    "engineering": ["/skills/engineering/"],
    "data": ["/skills/data/"],
    "support": ["/skills/support/"],
}


def create_agent_for_user(user_role: str):
    return create_deep_agent(
        model="anthropic:claude-sonnet-4-6",
        skills=SKILLS_BY_ROLE.get(user_role, []),
    )
```

这样，每项技能只需维护一份，不同智能体仅传入不同的路径。部署时，可以在图工厂中解析用户信息，并用相应的技能路径创建智能体。

> [!NOTE]
>
> SDK 只加载传给 `skills` 的来源，不会自动扫描 `~/.deepagents/...`、`~/.agents/...` 等目录。
>
> 有关 Deep Agents Code 的存储约定，请参阅[应用数据](https://docs.langchain.com/oss/deepagents/code/configuration#data-locations)。
>
> > [accordion] 在 SDK 中复现 Deep Agents Code 的来源顺序
> >
> > 要在 SDK 代码中实现与 Deep Agents Code 相同的覆盖逻辑，请显式列出所有需要的来源，按优先级从低到高排列：
> >
> > ```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > [
> > "<user-home>/.deepagents/{agent}/skills/",
> > "<user-home>/.agents/skills/",
> > "<project-root>/.deepagents/skills/",
> > "<project-root>/.agents/skills/",
> > ]
> > ```
> >
> > 然后在创建智能体时，将排好顺序的列表传给 `skills`。

### 隔离技能库 {#isolate-skill-libraries}

如果同一技能路径应为不同用户、角色、租户、工作区或环境提供不同文件，请使用相互隔离的技能库。例如，每个智能体都可以接收 `skills=["/skills/"]`，而后端会将 `/skills/` 解析到对应身份或部署上下文的存储空间。

下面的示例使用 [StoreBackend](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend)，同样的方法也适用于任何能根据运行时上下文解析文件的后端：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend

agent = create_deep_agent(
    model="anthropic:claude-sonnet-4-6",
    skills=["/skills/"],
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/skills/": StoreBackend(
                namespace=lambda rt: (
                    rt.server_info.assistant_id,
                    rt.server_info.user.identity,
                ),
            ),
        },
    ),
)
```

这样，智能体配置保持不变，由后端决定智能体能访问哪些技能文件。隔离维度不限于用户 ID，也可按角色、租户、工作区、组织、环境或请求类型划分。

要填充共享技能库，请用应用代码或管理流程预置内容：

* 当一个工作区的所有技能都适用于整个组织时，按组织 ID 划分命名空间。若智能体应当使用这些技能但无权修改，请同时将[技能设置为只读](#read-only-skills)。
* 如果每个用户都需要自己的独立技能库，则按用户 ID 划分命名空间，例如上例所示。

写入 `/company-policies/SKILL.md` 等键以及含有 `content` 和 `encoding` 字段的对应值。读取记录前，后端会先去掉 `/skills/` 路由前缀。

你还可以组合共享库与个人库：将 `/skills/approved/` 路由到组织级 `StoreBackend`，将 `/skills/editable/` 路由到用户级后端，并在 `skills` 中传入两条路径。参见[可写技能](#writable-skills)。

### 组合多个技能来源 {#compose-multiple-sources}

如果智能体应看到多个技能库，就传入多条路径。例如，可以组合组织批准的技能、团队专用流程，以及针对特定请求的指令：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="anthropic:claude-sonnet-4-6",
    skills=["/skills/org/", "/skills/team/", "/skills/request/"],
)
```

每条路径都可以根据运行时上下文指向同一后端、不同后端或隔离的独立后端。如果需要托管方案来处理技能访问、共享和工作区内可见性，请参阅 [Fleet 技能](https://docs.langchain.com/langsmith/fleet/skills.md)。

## 重新加载技能 {#reload-skills}

技能在每个线程中只加载一次，并保留在智能体状态中，后续每次模型调用都复用同一份列表。之后新增、编辑或删除技能，都不会反映到模型中。配置了检查点保存器时才会这样；否则各次运行间不会保留状态，每次运行都会重新加载技能。

清空存储的技能元数据，即可在下次运行开始时重新加载所有来源。

> [!NOTE]
>
> 本地运行通常没有检查点保存器，因此技能改动会立即生效，技能看起来像是在自行刷新。[LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md) 会自动配置持久化检查点保存器，同一智能体会在整个线程生命周期内保留其技能。参见[生产部署](https://docs.langchain.com/oss/python/deepagents/going-to-production)。

> [!NOTE]
>
> 重新加载技能要求 `deepagents>=0.7.16`。

可以在运行输入中传入重置值，在一次调用内完成重新加载与运行：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
config = {"configurable": {"thread_id": "1"}}

result = agent.invoke(
    {
        "messages": [{"role": "user", "content": "What is LangGraph?"}],
        "skills_metadata": None,
    },
    config=config,
)
```

也可以在两次运行之间更新状态，以重置线程中的技能：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent.update_state(config, {"skills_metadata": None})
```

使用 `None`，不要使用空列表。空列表表示已加载这些来源但其中没有技能，因此本次运行剩余期间智能体不会看到任何技能。

> [!NOTE]
>
> 如果重新加载后得到的技能列表不同，系统提示词会变化，该线程的提示词缓存也会失效。如果列表不变，提示词保持原样，不会产生额外开销。

中间件也可以重置这个值，这样应用就可以自行决定何时需要刷新线程中的技能。

加载在每次运行开始时进行，所以从钩子发出的重置会在下次运行生效，不会在本次运行中途生效。请在 `after_agent` 中重置，而不要在 `after_model` 中重置。如果运行中途写入重置值，本次运行剩余的模型调用就不再获得技能列表。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Any

from deepagents.middleware import SkillsState
from langchain.agents.middleware import AgentMiddleware


class ReloadEditedSkills(AgentMiddleware[SkillsState]):
    """Reload skills on the next run when the agent edited one."""

    state_schema = SkillsState

    def after_agent(self, state: SkillsState, runtime) -> dict[str, Any] | None:
        if not agent_edited_skills(state):
            return None
        return {"skills_metadata": None}
```

## 固定技能 {#pin-skills}

通常，智能体自行判断技能是否适用后才读取。如果用户在应用中点名某项技能，例如键入 `/langgraph-docs` 或从菜单选择，可以固定该技能。Deep Agents 随后会把技能说明放入对话，不必等智能体自行选中。

> [!NOTE]
>
> 固定技能要求 `deepagents>=0.7.23`。

在运行输入的 `pinned_skills` 中传入技能名称：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
result = agent.invoke(
    {
        "messages": [{"role": "user", "content": "What is LangGraph?"}],
        "pinned_skills": ["langgraph-docs"],
    },
    config={"configurable": {"thread_id": "1"}},
)
```

下次调用模型前，`SkillsMiddleware` 会依次读取各项技能的 `SKILL.md`，并按指定顺序将其作为 `HumanMessage` 加到对话中。每条消息保留技能文件的内容，但不包含前置元数据：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<skill name="langgraph-docs" path="/skills/langgraph-docs/SKILL.md">
# langgraph-docs

## Overview
...
</skill>
```

每条消息的 `additional_kwargs["lc_source"]` 已设为 `"pinned_skill"`，`additional_kwargs["skill"]` 中还包含技能的 `name`、`path` 和 `description`，便于界面用标签代替全文。

固定技能遵循以下规则：

* 消息会按写入时的内容保留在对话中。以后编辑 `SKILL.md` 不会修改已有消息。再次固定同一技能会追加新消息，不会改写旧消息，因此提示词缓存仍可复用。
* 如果名称未匹配到已加载的技能，或技能的 `SKILL.md` 无法读取，中间件会跳过该项，并记录一条调试级日志。
* 固定技能会启用相应的[技能工具](#add-tools-to-skills)，效果与智能体读取该技能的 `SKILL.md` 相同。

### 固定消息中点名的技能 {#pin-skills-named-in-a-message}

Deep Agents 不会在消息中查找技能名称。应用需要自行选择语法，找出名称并传入 `pinned_skills`。下面的示例固定消息中以 `/skill-name` 形式提到的每项技能，并原样发送消息文本：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import re

SKILL_REFERENCE = re.compile(r"(?<!\S)/([a-z0-9-]+)")

message = "/langgraph-docs How do I add a checkpointer to my graph?"
pinned_skills = SKILL_REFERENCE.findall(message)  # ["langgraph-docs"]

result = agent.invoke(
    {
        "messages": [{"role": "user", "content": message}],
        "pinned_skills": pinned_skills,
    },
    config={"configurable": {"thread_id": "1"}},
)
```

该模式会匹配 `/` 后跟技能名称的写法，要求出现在消息开头或空格之后。它不会核对技能列表，因为中间件会跳过未知名称。要支持其他写法（例如 `$skill-name`），请修改匹配模式。

## 子智能体的技能 {#skills-for-subagents}

使用[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)时，可以配置各类型可以访问的技能：

* **通用子智能体**：向 `create_deep_agent` 传入 `skills` 时，它会自动继承主智能体的技能，无须额外配置。
* **自定义子智能体**：不会继承主智能体的技能。请在各子智能体定义中添加 `skills` 参数，并指定它自己的技能来源路径。

技能状态完全隔离：子智能体看不到主智能体的技能，主智能体也看不到子智能体的技能。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

research_subagent = {
    "name": "researcher",
    "description": "Research assistant with specialized skills",
    "system_prompt": "You are a researcher.",
    "tools": [web_search],
    "skills": ["/skills/researcher/"],  # Subagent-specific skills
}

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    skills=["/skills/main/"],  # Main agent and GP subagent get these
    subagents=[research_subagent],  # Researcher gets only its own skills
)
```

有关子智能体的配置与技能继承，请参阅[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)。

## 技能权限 {#skill-permissions}

技能的可用范围决定智能体能看到哪些技能文件；技能权限则决定智能体能否读取、写入这些文件，或是否须暂停以等待人工批准。使用[文件系统权限](https://docs.langchain.com/oss/python/deepagents/permissions.md)可按路径设置读写规则；要审批写操作，请使用 [`interrupt_on`](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop) 或配置 `mode="interrupt"` 权限规则。

### 只读技能 {#read-only-skills}

如果希望智能体使用经过筛选的技能库但不能修改它，请将技能路径路由到存有已批准技能的后端，并拒绝该路径下的写操作。智能体仍可发现和读取这些技能，但只有应用代码或管理流程可以更新后端内容。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import FilesystemPermission, create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()  # Good for local dev; omit for LangSmith Agent Server

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/skills/": StoreBackend(
                namespace=lambda rt: ("curated-skills", rt.context.org_id),
            ),
        },
    ),
    skills=["/skills/"],
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/skills/**"],
            mode="deny",
        ),
    ],
    store=store,
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import FilesystemPermission, create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()  # Good for local dev; omit for LangSmith Agent Server

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/skills/": StoreBackend(
                namespace=lambda rt: ("curated-skills", rt.context.org_id),
            ),
        },
    ),
    skills=["/skills/"],
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/skills/**"],
            mode="deny",
        ),
    ],
    store=store,
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import FilesystemPermission, create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()  # Good for local dev; omit for LangSmith Agent Server

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/skills/": StoreBackend(
                namespace=lambda rt: ("curated-skills", rt.context.org_id),
            ),
        },
    ),
    skills=["/skills/"],
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/skills/**"],
            mode="deny",
        ),
    ],
    store=store,
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import FilesystemPermission, create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()  # Good for local dev; omit for LangSmith Agent Server

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/skills/": StoreBackend(
                namespace=lambda rt: ("curated-skills", rt.context.org_id),
            ),
        },
    ),
    skills=["/skills/"],
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/skills/**"],
            mode="deny",
        ),
    ],
    store=store,
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import FilesystemPermission, create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()  # Good for local dev; omit for LangSmith Agent Server

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/skills/": StoreBackend(
                namespace=lambda rt: ("curated-skills", rt.context.org_id),
            ),
        },
    ),
    skills=["/skills/"],
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/skills/**"],
            mode="deny",
        ),
    ],
    store=store,
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import FilesystemPermission, create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()  # Good for local dev; omit for LangSmith Agent Server

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/skills/": StoreBackend(
                namespace=lambda rt: ("curated-skills", rt.context.org_id),
            ),
        },
    ),
    skills=["/skills/"],
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/skills/**"],
            mode="deny",
        ),
    ],
    store=store,
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import FilesystemPermission, create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()  # Good for local dev; omit for LangSmith Agent Server

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/skills/": StoreBackend(
                namespace=lambda rt: ("curated-skills", rt.context.org_id),
            ),
        },
    ),
    skills=["/skills/"],
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/skills/**"],
            mode="deny",
        ),
    ],
    store=store,
)
```

这种方式适用于企业知识库、获批的工具使用说明，以及需要防止智能体修改原始内容的集中管理技能包。

### 可写技能 {#writable-skills}

默认情况下，只要后端支持写入，且没有规则拒绝访问相应路径，智能体就可以写入技能文件。要只允许智能体创建或更新指定技能：

1. 将可写路径路由到能够持久保存改动的后端。
2. 在 `skills` 中传入这些路径。
3. 为所有应保持只读的路径设置 `deny` 规则。路径有重叠时，相比范围更广的拒绝规则，应把更具体的规则列在前面（参见[规则顺序](https://docs.langchain.com/oss/python/deepagents/permissions.md#rule-ordering)）。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import FilesystemPermission, create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()  # Use for local dev; omit for LangSmith Agent Server

agent = create_deep_agent(
    model="anthropic:claude-sonnet-4-6",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/skills/approved/": StoreBackend(
                namespace=lambda rt: ("approved-skills", rt.context.org_id),
            ),
            "/skills/editable/": StoreBackend(
                namespace=lambda rt: (
                    "editable-skills",
                    rt.server_info.user.identity,
                ),
            ),
        },
    ),
    skills=["/skills/approved/", "/skills/editable/"],
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/skills/approved/**"],
            mode="deny",
        ),
    ],
    store=store,
)
```

智能体使用 `write_file` 和 `edit_file` 创建或更新 `SKILL.md` 及辅助文件。如果只是想积累长期经验，不妨将另一路径（例如 `/memories/`）路由到单独的可写后端。参见[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)以了解路由和 store 的配置。

### 写入审批 {#write-approval}

如果允许智能体写入技能文件，但写入前需要人工确认，请使用 [`interrupt_on`](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop) 或配置 `mode="interrupt"` 权限规则。两种方式都会在执行 `write_file` 或 `edit_file` 前暂停，并采用相同的恢复流程。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import FilesystemPermission, create_deep_agent
from langgraph.checkpoint.memory import MemorySaver

agent = create_deep_agent(
    model="anthropic:claude-sonnet-4-6",
    skills=["/skills/editable/"],
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/skills/**"],
            mode="interrupt",
        ),
    ],
    checkpointer=MemorySaver(),  # Required to pause and resume
)
```

也可以配置 `interrupt_on={"write_file": True, "edit_file": True}`，让所有文件系统写操作都要求批准，而不只针对技能路径。这两种方式采用同一种恢复流程。有关处理和恢复中断，请参阅[人工介入](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)。

> [!NOTE]
>
> 文件系统权限中断要求 `deepagents>=0.6.8`。

## 在技能中执行代码 {#execute-code-with-skills}

没有代码执行功能时，技能只能提供静态内容：智能体读取说明，并遵循它们使用已可用的工具。代码执行让智能体可以实际运行技能附带的脚本，例如安装依赖、调用命令行工具或处理数据，而不只是阅读说明。

技能通过[沙箱脚本](#sandbox-scripts)执行代码：智能体在捆绑脚本可用的沙箱后端中运行它。需要在智能体运行过程中安装依赖或运行脚本时，可以采用这种方式。

### 沙箱脚本 {#sandbox-scripts}

技能可以在 `SKILL.md` 旁附带脚本。请在 `SKILL.md` 中引用脚本，让智能体知道何时运行：

**skills**

**arxiv-search**

**SKILL.md**

**scripts**

**search.py**

```md theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
---
name: arxiv-search
description: Search the arXiv preprint repository for research papers. Use when the user asks about academic papers, recent research, or scientific literature.
---

# arxiv-search

Search arXiv for papers matching the user's query.

## Instructions

1. Run `scripts/search.py` with the user's query as an argument.
2. Parse the results and present them with title, authors, abstract summary, and link.
3. If the user asks for more detail on a specific paper, fetch the full abstract.
```

智能体可以从任意后端*读取*脚本，但要*执行*脚本，就需要可以使用 shell。只有[沙箱后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)提供这种执行环境。

[沙箱后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)在隔离容器中运行，拥有自己的文件系统。如果技能文件存放在沙箱之外，须先传入脚本，才能在沙箱中执行。可使用[自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom.md)完成传输：

* **`before_agent`**：从后端读取技能文件，并在智能体开始运行前上传到沙箱。
* **`after_agent`**：从沙箱下载任何更新或新建的技能文件，写回后端，以便后续运行使用这些改动。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio
from pathlib import Path
from typing import Any

from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StoreBackend
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.backends.utils import create_file_data
from langchain.agents.middleware import AgentMiddleware, AgentState

from langgraph.runtime import Runtime
from langgraph.store.memory import InMemoryStore
from langsmith.sandbox import SandboxClient

# Identical skill bundles for every user: one shared store namespace.
SKILLS_SHARED_NAMESPACE = ("skills", "builtin")


class SkillSandboxSyncMiddleware(AgentMiddleware[AgentState, Any, Any]):
    """Copy shared skill files from the store into the sandbox before each agent run."""

    def __init__(self, backend: CompositeBackend) -> None:
        super().__init__()
        self.backend = backend

    async def abefore_agent(self, state: AgentState, runtime: Runtime[Any]) -> None:
        store = runtime.store

        files: list[tuple[str, bytes]] = []
        for item in await store.asearch(SKILLS_SHARED_NAMESPACE):
            key = str(item.key)
            if ".." in key or any(c in key for c in ("*", "?")):
                msg = f"Invalid key: {key}"
                raise ValueError(msg)
            normalized = key if key.startswith("/") else f"/{key}"
            # CompositeBackend routes paths and batches uploads to the right backend.
            files.append((f"/skills{normalized}", item.value["content"].encode()))

        if files:
            await self.backend.aupload_files(files)


async def seed_skill_store(store: InMemoryStore) -> None:
    """Load canonical skill files from disk into the shared store namespace (run once at deploy).
    You can retrieve skills from any source (local filesystem, remote URL, etc.).
    """
    skills_dir = Path(__file__).resolve().parent / "skills"
    for file_path in sorted(p for p in skills_dir.rglob("*") if p.is_file()):
        rel = file_path.relative_to(skills_dir).as_posix()
        key = f"/{rel}"
        await store.aput(
            SKILLS_SHARED_NAMESPACE,
            key,
            create_file_data(file_path.read_text(encoding="utf-8")),
        )


async def main() -> None:
    store = InMemoryStore()
    await seed_skill_store(store)

    client = SandboxClient()
    ls_sandbox = client.create_sandbox()
    sandbox_backend = LangSmithSandbox(sandbox=ls_sandbox)

    backend = CompositeBackend(
        default=sandbox_backend,
        routes={
            "/skills/": StoreBackend(
                store=store,
                namespace=lambda _rt: SKILLS_SHARED_NAMESPACE,
            ),
        },
    )

    try:
        agent = create_deep_agent(
            model="google_genai:gemini-4-hydrogen",
            backend=backend,
            skills=["/skills/"],
            store=store,
            middleware=[SkillSandboxSyncMiddleware(backend)],
        )

    finally:
        client.delete_sandbox(ls_sandbox.name)


if __name__ == "__main__":
    asyncio.run(main())
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio
from pathlib import Path
from typing import Any

from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StoreBackend
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.backends.utils import create_file_data
from langchain.agents.middleware import AgentMiddleware, AgentState

from langgraph.runtime import Runtime
from langgraph.store.memory import InMemoryStore
from langsmith.sandbox import SandboxClient

# Identical skill bundles for every user: one shared store namespace.
SKILLS_SHARED_NAMESPACE = ("skills", "builtin")


class SkillSandboxSyncMiddleware(AgentMiddleware[AgentState, Any, Any]):
    """Copy shared skill files from the store into the sandbox before each agent run."""

    def __init__(self, backend: CompositeBackend) -> None:
        super().__init__()
        self.backend = backend

    async def abefore_agent(self, state: AgentState, runtime: Runtime[Any]) -> None:
        store = runtime.store

        files: list[tuple[str, bytes]] = []
        for item in await store.asearch(SKILLS_SHARED_NAMESPACE):
            key = str(item.key)
            if ".." in key or any(c in key for c in ("*", "?")):
                msg = f"Invalid key: {key}"
                raise ValueError(msg)
            normalized = key if key.startswith("/") else f"/{key}"
            # CompositeBackend routes paths and batches uploads to the right backend.
            files.append((f"/skills{normalized}", item.value["content"].encode()))

        if files:
            await self.backend.aupload_files(files)


async def seed_skill_store(store: InMemoryStore) -> None:
    """Load canonical skill files from disk into the shared store namespace (run once at deploy).
    You can retrieve skills from any source (local filesystem, remote URL, etc.).
    """
    skills_dir = Path(__file__).resolve().parent / "skills"
    for file_path in sorted(p for p in skills_dir.rglob("*") if p.is_file()):
        rel = file_path.relative_to(skills_dir).as_posix()
        key = f"/{rel}"
        await store.aput(
            SKILLS_SHARED_NAMESPACE,
            key,
            create_file_data(file_path.read_text(encoding="utf-8")),
        )


async def main() -> None:
    store = InMemoryStore()
    await seed_skill_store(store)

    client = SandboxClient()
    ls_sandbox = client.create_sandbox()
    sandbox_backend = LangSmithSandbox(sandbox=ls_sandbox)

    backend = CompositeBackend(
        default=sandbox_backend,
        routes={
            "/skills/": StoreBackend(
                store=store,
                namespace=lambda _rt: SKILLS_SHARED_NAMESPACE,
            ),
        },
    )

    try:
        agent = create_deep_agent(
            model="openai:gpt-6.1-sol",
            backend=backend,
            skills=["/skills/"],
            store=store,
            middleware=[SkillSandboxSyncMiddleware(backend)],
        )

    finally:
        client.delete_sandbox(ls_sandbox.name)


if __name__ == "__main__":
    asyncio.run(main())
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio
from pathlib import Path
from typing import Any

from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StoreBackend
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.backends.utils import create_file_data
from langchain.agents.middleware import AgentMiddleware, AgentState

from langgraph.runtime import Runtime
from langgraph.store.memory import InMemoryStore
from langsmith.sandbox import SandboxClient

# Identical skill bundles for every user: one shared store namespace.
SKILLS_SHARED_NAMESPACE = ("skills", "builtin")


class SkillSandboxSyncMiddleware(AgentMiddleware[AgentState, Any, Any]):
    """Copy shared skill files from the store into the sandbox before each agent run."""

    def __init__(self, backend: CompositeBackend) -> None:
        super().__init__()
        self.backend = backend

    async def abefore_agent(self, state: AgentState, runtime: Runtime[Any]) -> None:
        store = runtime.store

        files: list[tuple[str, bytes]] = []
        for item in await store.asearch(SKILLS_SHARED_NAMESPACE):
            key = str(item.key)
            if ".." in key or any(c in key for c in ("*", "?")):
                msg = f"Invalid key: {key}"
                raise ValueError(msg)
            normalized = key if key.startswith("/") else f"/{key}"
            # CompositeBackend routes paths and batches uploads to the right backend.
            files.append((f"/skills{normalized}", item.value["content"].encode()))

        if files:
            await self.backend.aupload_files(files)


async def seed_skill_store(store: InMemoryStore) -> None:
    """Load canonical skill files from disk into the shared store namespace (run once at deploy).
    You can retrieve skills from any source (local filesystem, remote URL, etc.).
    """
    skills_dir = Path(__file__).resolve().parent / "skills"
    for file_path in sorted(p for p in skills_dir.rglob("*") if p.is_file()):
        rel = file_path.relative_to(skills_dir).as_posix()
        key = f"/{rel}"
        await store.aput(
            SKILLS_SHARED_NAMESPACE,
            key,
            create_file_data(file_path.read_text(encoding="utf-8")),
        )


async def main() -> None:
    store = InMemoryStore()
    await seed_skill_store(store)

    client = SandboxClient()
    ls_sandbox = client.create_sandbox()
    sandbox_backend = LangSmithSandbox(sandbox=ls_sandbox)

    backend = CompositeBackend(
        default=sandbox_backend,
        routes={
            "/skills/": StoreBackend(
                store=store,
                namespace=lambda _rt: SKILLS_SHARED_NAMESPACE,
            ),
        },
    )

    try:
        agent = create_deep_agent(
            model="anthropic:claude-sonnet-5",
            backend=backend,
            skills=["/skills/"],
            store=store,
            middleware=[SkillSandboxSyncMiddleware(backend)],
        )

    finally:
        client.delete_sandbox(ls_sandbox.name)


if __name__ == "__main__":
    asyncio.run(main())
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio
from pathlib import Path
from typing import Any

from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StoreBackend
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.backends.utils import create_file_data
from langchain.agents.middleware import AgentMiddleware, AgentState

from langgraph.runtime import Runtime
from langgraph.store.memory import InMemoryStore
from langsmith.sandbox import SandboxClient

# Identical skill bundles for every user: one shared store namespace.
SKILLS_SHARED_NAMESPACE = ("skills", "builtin")


class SkillSandboxSyncMiddleware(AgentMiddleware[AgentState, Any, Any]):
    """Copy shared skill files from the store into the sandbox before each agent run."""

    def __init__(self, backend: CompositeBackend) -> None:
        super().__init__()
        self.backend = backend

    async def abefore_agent(self, state: AgentState, runtime: Runtime[Any]) -> None:
        store = runtime.store

        files: list[tuple[str, bytes]] = []
        for item in await store.asearch(SKILLS_SHARED_NAMESPACE):
            key = str(item.key)
            if ".." in key or any(c in key for c in ("*", "?")):
                msg = f"Invalid key: {key}"
                raise ValueError(msg)
            normalized = key if key.startswith("/") else f"/{key}"
            # CompositeBackend routes paths and batches uploads to the right backend.
            files.append((f"/skills{normalized}", item.value["content"].encode()))

        if files:
            await self.backend.aupload_files(files)


async def seed_skill_store(store: InMemoryStore) -> None:
    """Load canonical skill files from disk into the shared store namespace (run once at deploy).
    You can retrieve skills from any source (local filesystem, remote URL, etc.).
    """
    skills_dir = Path(__file__).resolve().parent / "skills"
    for file_path in sorted(p for p in skills_dir.rglob("*") if p.is_file()):
        rel = file_path.relative_to(skills_dir).as_posix()
        key = f"/{rel}"
        await store.aput(
            SKILLS_SHARED_NAMESPACE,
            key,
            create_file_data(file_path.read_text(encoding="utf-8")),
        )


async def main() -> None:
    store = InMemoryStore()
    await seed_skill_store(store)

    client = SandboxClient()
    ls_sandbox = client.create_sandbox()
    sandbox_backend = LangSmithSandbox(sandbox=ls_sandbox)

    backend = CompositeBackend(
        default=sandbox_backend,
        routes={
            "/skills/": StoreBackend(
                store=store,
                namespace=lambda _rt: SKILLS_SHARED_NAMESPACE,
            ),
        },
    )

    try:
        agent = create_deep_agent(
            model="openrouter:z-ai/glm-5.2",
            backend=backend,
            skills=["/skills/"],
            store=store,
            middleware=[SkillSandboxSyncMiddleware(backend)],
        )

    finally:
        client.delete_sandbox(ls_sandbox.name)


if __name__ == "__main__":
    asyncio.run(main())
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio
from pathlib import Path
from typing import Any

from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StoreBackend
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.backends.utils import create_file_data
from langchain.agents.middleware import AgentMiddleware, AgentState

from langgraph.runtime import Runtime
from langgraph.store.memory import InMemoryStore
from langsmith.sandbox import SandboxClient

# Identical skill bundles for every user: one shared store namespace.
SKILLS_SHARED_NAMESPACE = ("skills", "builtin")


class SkillSandboxSyncMiddleware(AgentMiddleware[AgentState, Any, Any]):
    """Copy shared skill files from the store into the sandbox before each agent run."""

    def __init__(self, backend: CompositeBackend) -> None:
        super().__init__()
        self.backend = backend

    async def abefore_agent(self, state: AgentState, runtime: Runtime[Any]) -> None:
        store = runtime.store

        files: list[tuple[str, bytes]] = []
        for item in await store.asearch(SKILLS_SHARED_NAMESPACE):
            key = str(item.key)
            if ".." in key or any(c in key for c in ("*", "?")):
                msg = f"Invalid key: {key}"
                raise ValueError(msg)
            normalized = key if key.startswith("/") else f"/{key}"
            # CompositeBackend routes paths and batches uploads to the right backend.
            files.append((f"/skills{normalized}", item.value["content"].encode()))

        if files:
            await self.backend.aupload_files(files)


async def seed_skill_store(store: InMemoryStore) -> None:
    """Load canonical skill files from disk into the shared store namespace (run once at deploy).
    You can retrieve skills from any source (local filesystem, remote URL, etc.).
    """
    skills_dir = Path(__file__).resolve().parent / "skills"
    for file_path in sorted(p for p in skills_dir.rglob("*") if p.is_file()):
        rel = file_path.relative_to(skills_dir).as_posix()
        key = f"/{rel}"
        await store.aput(
            SKILLS_SHARED_NAMESPACE,
            key,
            create_file_data(file_path.read_text(encoding="utf-8")),
        )


async def main() -> None:
    store = InMemoryStore()
    await seed_skill_store(store)

    client = SandboxClient()
    ls_sandbox = client.create_sandbox()
    sandbox_backend = LangSmithSandbox(sandbox=ls_sandbox)

    backend = CompositeBackend(
        default=sandbox_backend,
        routes={
            "/skills/": StoreBackend(
                store=store,
                namespace=lambda _rt: SKILLS_SHARED_NAMESPACE,
            ),
        },
    )

    try:
        agent = create_deep_agent(
            model="fireworks:accounts/fireworks/models/glm-5p2",
            backend=backend,
            skills=["/skills/"],
            store=store,
            middleware=[SkillSandboxSyncMiddleware(backend)],
        )

    finally:
        client.delete_sandbox(ls_sandbox.name)


if __name__ == "__main__":
    asyncio.run(main())
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio
from pathlib import Path
from typing import Any

from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StoreBackend
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.backends.utils import create_file_data
from langchain.agents.middleware import AgentMiddleware, AgentState

from langgraph.runtime import Runtime
from langgraph.store.memory import InMemoryStore
from langsmith.sandbox import SandboxClient

# Identical skill bundles for every user: one shared store namespace.
SKILLS_SHARED_NAMESPACE = ("skills", "builtin")


class SkillSandboxSyncMiddleware(AgentMiddleware[AgentState, Any, Any]):
    """Copy shared skill files from the store into the sandbox before each agent run."""

    def __init__(self, backend: CompositeBackend) -> None:
        super().__init__()
        self.backend = backend

    async def abefore_agent(self, state: AgentState, runtime: Runtime[Any]) -> None:
        store = runtime.store

        files: list[tuple[str, bytes]] = []
        for item in await store.asearch(SKILLS_SHARED_NAMESPACE):
            key = str(item.key)
            if ".." in key or any(c in key for c in ("*", "?")):
                msg = f"Invalid key: {key}"
                raise ValueError(msg)
            normalized = key if key.startswith("/") else f"/{key}"
            # CompositeBackend routes paths and batches uploads to the right backend.
            files.append((f"/skills{normalized}", item.value["content"].encode()))

        if files:
            await self.backend.aupload_files(files)


async def seed_skill_store(store: InMemoryStore) -> None:
    """Load canonical skill files from disk into the shared store namespace (run once at deploy).
    You can retrieve skills from any source (local filesystem, remote URL, etc.).
    """
    skills_dir = Path(__file__).resolve().parent / "skills"
    for file_path in sorted(p for p in skills_dir.rglob("*") if p.is_file()):
        rel = file_path.relative_to(skills_dir).as_posix()
        key = f"/{rel}"
        await store.aput(
            SKILLS_SHARED_NAMESPACE,
            key,
            create_file_data(file_path.read_text(encoding="utf-8")),
        )


async def main() -> None:
    store = InMemoryStore()
    await seed_skill_store(store)

    client = SandboxClient()
    ls_sandbox = client.create_sandbox()
    sandbox_backend = LangSmithSandbox(sandbox=ls_sandbox)

    backend = CompositeBackend(
        default=sandbox_backend,
        routes={
            "/skills/": StoreBackend(
                store=store,
                namespace=lambda _rt: SKILLS_SHARED_NAMESPACE,
            ),
        },
    )

    try:
        agent = create_deep_agent(
            model="baseten:zai-org/GLM-5.2",
            backend=backend,
            skills=["/skills/"],
            store=store,
            middleware=[SkillSandboxSyncMiddleware(backend)],
        )

    finally:
        client.delete_sandbox(ls_sandbox.name)


if __name__ == "__main__":
    asyncio.run(main())
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import asyncio
from pathlib import Path
from typing import Any

from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StoreBackend
from deepagents.backends.langsmith import LangSmithSandbox
from deepagents.backends.utils import create_file_data
from langchain.agents.middleware import AgentMiddleware, AgentState

from langgraph.runtime import Runtime
from langgraph.store.memory import InMemoryStore
from langsmith.sandbox import SandboxClient

# Identical skill bundles for every user: one shared store namespace.
SKILLS_SHARED_NAMESPACE = ("skills", "builtin")


class SkillSandboxSyncMiddleware(AgentMiddleware[AgentState, Any, Any]):
    """Copy shared skill files from the store into the sandbox before each agent run."""

    def __init__(self, backend: CompositeBackend) -> None:
        super().__init__()
        self.backend = backend

    async def abefore_agent(self, state: AgentState, runtime: Runtime[Any]) -> None:
        store = runtime.store

        files: list[tuple[str, bytes]] = []
        for item in await store.asearch(SKILLS_SHARED_NAMESPACE):
            key = str(item.key)
            if ".." in key or any(c in key for c in ("*", "?")):
                msg = f"Invalid key: {key}"
                raise ValueError(msg)
            normalized = key if key.startswith("/") else f"/{key}"
            # CompositeBackend routes paths and batches uploads to the right backend.
            files.append((f"/skills{normalized}", item.value["content"].encode()))

        if files:
            await self.backend.aupload_files(files)


async def seed_skill_store(store: InMemoryStore) -> None:
    """Load canonical skill files from disk into the shared store namespace (run once at deploy).
    You can retrieve skills from any source (local filesystem, remote URL, etc.).
    """
    skills_dir = Path(__file__).resolve().parent / "skills"
    for file_path in sorted(p for p in skills_dir.rglob("*") if p.is_file()):
        rel = file_path.relative_to(skills_dir).as_posix()
        key = f"/{rel}"
        await store.aput(
            SKILLS_SHARED_NAMESPACE,
            key,
            create_file_data(file_path.read_text(encoding="utf-8")),
        )


async def main() -> None:
    store = InMemoryStore()
    await seed_skill_store(store)

    client = SandboxClient()
    ls_sandbox = client.create_sandbox()
    sandbox_backend = LangSmithSandbox(sandbox=ls_sandbox)

    backend = CompositeBackend(
        default=sandbox_backend,
        routes={
            "/skills/": StoreBackend(
                store=store,
                namespace=lambda _rt: SKILLS_SHARED_NAMESPACE,
            ),
        },
    )

    try:
        agent = create_deep_agent(
            model="ollama:north-mini-code-1.0",
            backend=backend,
            skills=["/skills/"],
            store=store,
            middleware=[SkillSandboxSyncMiddleware(backend)],
        )

    finally:
        client.delete_sandbox(ls_sandbox.name)


if __name__ == "__main__":
    asyncio.run(main())
```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/0052c946-fa0d-437b-ab76-6be7f4f5e557/r" icon="external-link" rich>
打开本示例在 LangSmith 中公开的运行记录。
</Card>

有关如何在执行前预置技能与记忆、执行后同步回后端的完整示例，请参阅[用自定义中间件同步技能和记忆](https://docs.langchain.com/oss/python/deepagents/going-to-production#example-syncing-skills-and-memories-with-custom-middleware)。

## 故障排查 {#troubleshooting}

使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-deepagents-skills) 的追踪记录排查技能发现、`SKILL.md` 的 `read_file` 调用和辅助资源访问的问题。请先按[追踪快速入门](https://docs.langchain.com/langsmith/observability-quickstart.md)完成设置。也建议设置 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，用来监控追踪、检测问题并获得修复建议。

### 技能未激活 {#skill-not-activated}

**表现**：智能体处理了任务，但没有读取该技能的 `SKILL.md`。

**解决方法**：

1. **让描述更具体。** 智能体在[发现技能](#how-skills-work)时，仅根据 [`description`](#frontmatter-fields) 字段选择技能。请说明它能做什么、何时应使用，并使用智能体能匹配的关键词：

   ```yaml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
   # Good
   description: >-
     Search the arXiv preprint repository for research papers. Use when the
     user asks about academic papers, recent research, or scientific literature.

   # Poor
   description: Helps with research.
   ```

2. **减少技能之间的重叠。** 如果多项技能的描述相似，智能体可能选错技能，也可能一项都不选。让各项描述各有侧重，或[合并相关技能](#write-effective-skills)。

3. **确认技能位于 `skills` 数组中。** 只会从创建智能体时传入的路径，或各子智能体自己的 `skills` 参数中加载技能。

4. **固定技能。** 当用户或应用已经知道应使用哪项技能时，[固定该技能](#pin-skills)，不必依靠智能体来选。

### 启动时没有发现技能 {#skills-missing-at-startup}

**表现**：技能没有出现在系统提示词中，或用 `read_file` 读取 `SKILL.md` 时失败。

**解决方法**：

1. **检查技能路径。** 路径须使用正斜杠，并相对于后端根目录。对于 `FilesystemBackend`，路径相对于 `root_dir`；对于 `StateBackend`，调用 `invoke(files={...})` 时用 `create_file_data()` 准备并传入技能文件。

2. **检查路径层级。** `skills` 中的每一项都应指向包含技能子目录的来源目录。只传入含有 `SKILL.md` 的单个技能目录，不会发现其中的技能。

3. **校验 `SKILL.md` 的[前置元数据](#frontmatter-fields)。** [`name`](#frontmatter-fields) 必须与父目录名称一致，并符合 [Agent Skills 规范](https://agentskills.io/specification)。用 [`skills-ref` 校验工具](https://github.com/agentskills/agentskills/tree/main/skills-ref) 检查格式。

4. **检查文件大小。** 发现技能时，`SKILL.md` 超过 10 MB 的技能会被跳过。

5. **检查分层来源。** 多处来源有同名技能时，[以排在最后的来源为准](#usage)。较旧或空的副本可能覆盖预期版本。

### 技能改动没有生效 {#skill-changes-not-picked-up}

**表现**：新增、编辑或删除技能后，智能体仍使用旧的技能列表。

**解决方法**：每个线程仅加载一次技能。请重置保存的元数据，使下一次运行重新读取所有来源。参见[重新加载技能](#reload-skills)。

### 找不到辅助文件 {#supporting-files-not-found}

**表现**：智能体读取了 `SKILL.md`，却无法访问脚本、参考资料或素材。

**解决方法**：

1. **在 `SKILL.md` 中引用文件。** 智能体不会自动发现辅助文件。请说明各文件包含什么以及何时使用，并使用从技能根目录出发的[相对路径](#reference-files-from-skill-md)。

2. **让文件留在技能目录内。** 文件路径由后端解析。确认说明中引用的路径确实有相应的辅助文件。

3. **将技能同步到沙箱。** 使用[沙箱后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)时，容器外的技能文件需要先传入，才能在沙箱中访问。参见[沙箱脚本](#sandbox-scripts)和[用自定义中间件同步技能和记忆](https://docs.langchain.com/oss/python/deepagents/going-to-production#example-syncing-skills-and-memories-with-custom-middleware)。

### 技能工具不可用 {#skill-tool-not-available}

**表现**：智能体在调用某项技能的 `include_tools` 中列出的工具时报出未知工具错误。

**解决方法**：

1. **确认智能体已读取技能。** 技能工具只有在智能体读取 `SKILL.md` 后才会出现；如果之后摘要压缩移除了读取记录，它们也会消失。参见[为技能添加工具](#add-tools-to-skills)。

2. **将 `include_tools` 写成字符串。** 工具名称用空格分隔，不支持 YAML 列表。

3. **检查名称。** 各名称都必须匹配传给智能体或 `SkillsMiddleware` 的工具，或由解析器处理。Deep Agents 仅在 `DEBUG` 日志级别记录找不到的名称，排查时请开启 `deepagents` logger 的调试日志。

### 脚本无法运行 {#scripts-fail-to-run}

**表现**：智能体可以读取脚本，但无法运行。

**解决方法**：智能体可以从任意后端读取脚本，但运行脚本需要带 shell 执行能力的[沙箱后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)。参见[执行代码与技能](#execute-code-with-skills)。

### 子智能体无法访问技能 {#subagent-cannot-access-a-skill}

**表现**：自定义子智能体看不到主智能体使用的技能。

**解决方法**：自定义子智能体不继承主智能体的技能。请分别在各[子智能体定义](#skills-for-subagents)中添加 `skills` 参数，指定其技能来源路径。使用 `create_deep_agent` 时，通用子智能体会自动继承主智能体的技能。

## 参考 {#reference}

### 技能、记忆和工具 {#skills-memory-and-tools}

技能、[记忆](https://docs.langchain.com/oss/python/deepagents/memory.md)（`AGENTS.md` 文件）和工具都能为智能体提供上下文或能力。下表说明各自适用的场景：

| | 技能 | 记忆 | 工具 |
| - | - | - | - |
| **用途** | 通过渐进式呈现发现的按需能力 | 启动时加载的持久上下文 | 智能体可调用的程序化操作 |
| **加载时机** | 智能体判断相关时才读取 | 启动时加载 | 每轮都可用 |
| **形式** | 命名目录下的 `SKILL.md` | `AGENTS.md` 文件 | 绑定到智能体的函数 |
| **分层规则** | 先用户后项目，后者优先 | 先用户后项目，二者合并 | 创建智能体时定义 |
| **适用场景** | 说明针对特定任务，且可能篇幅较长 | 上下文始终相关，例如项目约定和偏好 | 智能体需要做程序化操作，或无法访问文件系统 |

这些是指导原则，而非硬性区分。实际上，技能和记忆可以彼此融合。智能体可以在工作中更新自身的技能，记录新流程并逐步改进说明。这样，技能就像采用渐进式呈现的记忆：智能体逐步积累并按需查阅知识，而不必在每个提示词中加载全部内容。

### 前置元数据字段 {#frontmatter-fields}

[Agent Skills 规范](https://agentskills.io/specification)定义了以下前置元数据字段：

| 字段 | 是否必填 | 说明 |
| - | - | - |
| `name` | 是 | 长度为 1 到 64 个字符，只能包含小写字母、数字和连字符。必须与父目录名称一致。 |
| `description` | 是 | 技能的用途和使用时机。最多 1,024 个字符。 |
| `license` | 否 | 许可证名称，或对随附许可证文件的引用。 |
| `compatibility` | 否 | 环境要求，例如系统软件包和网络访问。最多 500 个字符。 |
| `metadata` | 否 | 其他可任意定义的键值对。 |
| `allowed-tools` | 否 | 以空格分隔的预先获准工具列表。实验性字段。 |

```md expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
---
name: langgraph-docs
description: Use this skill for requests related to LangGraph in order to fetch relevant documentation to provide accurate, up-to-date guidance.
license: MIT
compatibility: Requires internet access for fetching documentation URLs
metadata:
  author: langchain
  version: "1.0"
allowed-tools: fetch_url
---

# langgraph-docs

Instructions for the agent go here. See [Usage](#usage) for a complete example of skill instructions.
```

> [!WARNING]
>
> 有关详细限制和校验规则，请参阅完整的 [Agent Skills 规范](https://agentskills.io/specification)。在 Deep Agents 中，`SKILL.md` 文件必须小于 10 MB；超出限制的文件在加载技能时会被跳过。

更多技能示例见 [Deep Agents 技能示例](https://github.com/langchain-ai/deepagents/tree/main/libs/code/examples/skills)。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/skills.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
