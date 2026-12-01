---
title: "Define a Managed Deep Agent"
titleZh: "定义托管版 Deep Agents 智能体"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition"
descriptionZh: "为托管智能体配置模型和核心能力。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 定义托管版 Deep Agents 智能体

> 为托管智能体配置模型和核心能力。

智能体定义决定托管智能体使用的模型和核心能力。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

智能体入口位于项目根目录：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
```

完整目录布局见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

使用 `define_deep_agent` 定义智能体：

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_deep_agent

agent = define_deep_agent(
    name="research-assistant",
    model="openai:gpt-6.1-sol",
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_deep_agent

agent = define_deep_agent(
    name="research-assistant",
    model="anthropic:claude-sonnet-4-6",
)
```

```python Google Gemini theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_deep_agent

agent = define_deep_agent(
    name="research-assistant",
    model="google_genai:gemini-4-hydrogen",
)
```

```python Microsoft Foundry theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Install the required dependency: uv add langchain-azure-ai
import os

from langchain_azure_ai.chat_models import AzureAIOpenAIApiChatModel
from managed_deepagents import define_deep_agent

model = AzureAIOpenAIApiChatModel(
    endpoint=os.environ["AZURE_AI_OPENAI_ENDPOINT"],
    credential=os.environ["AZURE_OPENAI_API_KEY"],
    model=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
)

agent = define_deep_agent(
    name="research-assistant",
    model=model,
)
```

系统提示词、技能、记忆、沙盒、身份、消息渠道与定时计划，都通过对应的项目文件配置。参见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。如需为每次运行单独选择系统提示词、技能、MCP 服务器、记忆或沙盒，请参阅[按运行选择配置](#select-configuration-per-run)。

`define_deep_agent` 不会编译智能体，只返回定义。部署时，托管运行时通过 [create\_deep\_agent](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 编译该定义。下表是 [create\_deep\_agent](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 的参数，去掉了由运行时管理的部分。参见[与 Deep Agents 的关系](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md#relationship-to-deep-agents)。

## 参数 {#parameters}

| 参数 | 用途 |
| - | - |
| `name=` | 必需。传入以字母开头、仅包含字母、数字、下划线或连字符的静态字符串，例如 `"research-assistant"`。Managed Deep Agents 将名称用作图 ID 和 LangSmith 的默认部署名称；客户端调用部署时将其作为 `assistant_id` 传入。通过 `mda deploy --name` 可以覆盖部署名称，而不改动智能体定义。 |
| `model=` | 设置智能体使用的聊天模型。最简单的方式是传入 `provider:model` 字符串，并把提供商的 API 密钥加入 `.env`，使模型在本地和部署中都可用。如需通过代码调整模型参数，也可传入 LangChain 聊天模型实例。支持的提供商和模型选项见[模型](https://docs.langchain.com/oss/python/deepagents/models.md)。接入 LLM Gateway 的方法见[使用 LLM Gateway](#use-llm-gateway)。 |
| `tools=` | 添加智能体可调用的工具。在 `tools` 列表传入工具，使智能体能调用应用逻辑或外部服务。在本地模块中定义工具，从智能体入口导入并加入定义。参见[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)。若要添加远程 MCP 工具而不导入智能体入口，则使用 [MCP 连接器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md)。 |
| `middleware=` | 在模型调用、工具调用与智能体生命周期中添加行为。把中间件放进 `middleware` 列表，它们按列表顺序运行。参见[自定义中间件](https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware.md)。 |
| `subagents=` | 定义用于承接委派工作的专用智能体。如果要委派专业或占用大量上下文的工作，就传入子智能体定义。各子智能体可以有独立的提示词、模型和工具。关于子智能体及后台运行方式，见[子智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-subagents.md)。 |
| `permissions=` | 控制文件系统工具的路径级访问。在这里传入文件系统权限规则，限定智能体内置文件系统工具可读写的路径。如果项目声明了[沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)，此参数会被清除，因为权限规则会停用沙盒的 `execute` 工具。参见[权限](https://docs.langchain.com/oss/python/deepagents/permissions.md)。 |
| `interrupt_on=` | 暂停指定的工具调用，等待人工审批。设置 `interrupt_on` 后，人在调用执行前可批准、编辑或拒绝。参见[人工介入](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md#human-in-the-loop)。 |
| `response_format=` | 当智能体必须返回符合某个模式的数据，而不是不限格式的文本时，设置此参数。参见[结构化输出](https://docs.langchain.com/oss/python/langchain/structured-output.md)。 |
| `routes=` | 将 Deep Agents 后端挂载到不同路径前缀。参见[挂载自有后端](#mount-your-own-backends)。 |

> [!WARNING]
>
> 不要修改已部署智能体的 `name`。改名后，已有会话（thread）将无法加载。如果下次部署时没有通过 `mda deploy --name` 指定旧名称，还会创建一个不含原有记忆的新 Agent Server。

## 挂载自有后端 {#mount-your-own-backends}

`routes` 将 Deep Agents [后端](https://docs.langchain.com/oss/python/deepagents/backends.md)挂载到路径前缀，方式与 [`CompositeBackend`](https://docs.langchain.com/oss/python/deepagents/backends#compositebackend-router) 路由相同。匹配某个前缀的路径会去掉前缀并转发给对应后端。其他路径仍使用托管后端。

> [!NOTE]
>
> `routes` 需要 `managed-deepagents` 0.10.3 或更高版本。

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.backends import StoreBackend
from managed_deepagents import define_deep_agent

agent = define_deep_agent(
    name="research-assistant",
    routes={
        "/documents/": StoreBackend(namespace=lambda _rt: ("documents",)),
    },
)
```

使用此路由时，智能体文件工具对 `/documents/a.md` 的读写，会变成存储后端上的 `/a.md`。

* 每个前缀必须是以 `/` 开头并结尾的绝对目录，例如 `"/documents/"`。
* 前缀不能与 Managed Deep Agents 自己挂载的路径重叠：`/instructions.md`、`/skills/`、`/memories/`。
* 路由只适用于文件工具。[沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)中的 Shell 命令看不到这些挂载。

## 按运行选择配置 {#select-configuration-per-run}

要为每次运行选择智能体配置，请导出一个名为 `agent` 的函数，而不是直接导出定义。这样，同一个部署可以适应不同用户、任务或仓库。此函数称为图工厂，与 LangGraph [在运行时重建图](https://docs.langchain.com/langsmith/graph-rebuild.md)使用的模式相同：接收运行时并返回一个定义。

下例根据本次运行处理的仓库选择指令与技能。假设项目有 `skills/python-service/` 和 `skills/typescript-web/` 两个目录，并且分别含有一个 [`SKILL.md`](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills)。

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import TypedDict

from managed_deepagents import ManagedServerRuntime, define_deep_agent


class AppContext(TypedDict, total=False):
    repository: str


def agent(runtime: ManagedServerRuntime[AppContext]):
    execution = runtime.execution_runtime
    context = execution.context if execution is not None else None
    python_service = context is not None and context.get("repository") == "payments-service"
    return define_deep_agent(
        name="open-swe",
        model="openai:gpt-6.1-sol",
        instructions=(
            "Follow the payments service's API and reliability conventions."
            if python_service
            else "Follow the storefront's frontend and accessibility conventions."
        ),
        skills=["./skills/python-service" if python_service else "./skills/typescript-web"],
        context_schema=AppContext,
    )
```

工厂可以是同步或异步函数，它接收扩展了 LangGraph 原生 `ServerRuntime` 的 `ManagedServerRuntime`。请从 `execution_runtime.context` 读取运行上下文。对于渠道运行，上下文为 `None`；Agent Server 为检查而加载智能体时，`execution_runtime` 也为 `None`。

调用者通过运行的 `context` 选择配置：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
await client.runs.create(
    thread_id,
    "open-swe",
    input={"messages": [{"role": "user", "content": "Run the service test suite."}]},
    context={"repository": "payments-service"},
)
```

运行上下文属于应用数据，不代表已验证的身份。请在[工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)中依据运行时提供的已验证调用者检查授权。

### 选择托管资源 {#select-managed-resources}

工厂还可以选择静态智能体通常从项目文件读取的资源。省略某个字段会保留项目配置；如果提供一个值，它只会替换本次运行的配置：

| 字段 | 省略时 | 提供值时 | 清除时 |
| - | - | - | - |
| `instructions` | 使用 `instructions.md`。 | 使用指定的提示词。 | `""` 移除自定义指令。 |
| `skills` | 公开项目全部技能。 | 只公开选中的技能。 | `[]` 不公开技能。 |
| `mcp` | 使用 `mcp` 声明。 | 只使用选中的 MCP 定义。 | `[]` 不公开 MCP 工具。 |
| `sandbox` | 使用 `sandbox` 声明。 | 使用指定的沙盒。 | `None` 禁用沙盒。 |
| `memory` | 使用 `memory` 声明。 | 使用选中的记忆层。 | `None` 禁用持久记忆。 |
| `browser` | 使用根目录的 `browser.py`。 | 使用指定的浏览器定义。 | `None` 禁用浏览器工具。 |

> [!NOTE]
>
> SDK 0.10 加入了浏览器声明以及按运行选择浏览器的能力。即使由工厂选择浏览器，也要保留根目录的 `browser.py`。关于作用域、覆盖行为及禁用浏览器工具的方法，见[为每次运行选择浏览器](https://docs.langchain.com/langsmith/python/managed-deep-agents-browser-use.md#choose-a-browser-per-run)。

静态定义不能设置这些字段。技能路径必须以 `skills/<name>` 结尾，并指向项目中的某个技能。工厂也可返回生成的技能定义，但名称不能与项目技能重名。

下例按需启用文档 MCP 服务器，并为一个仓库设置更长的沙盒超时。它从 [`tools/mcp`](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors) 和 [`sandbox/`](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes) 导入声明：

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import TypedDict

from managed_deepagents import ManagedServerRuntime, define_deep_agent, define_sandbox

from sandbox import sandbox
from tools.mcp import mcp


class AppContext(TypedDict, total=False):
    repository: str
    needs_docs: bool


def agent(runtime: ManagedServerRuntime[AppContext]):
    execution = runtime.execution_runtime
    context = execution.context if execution is not None else None
    python_service = context is not None and context.get("repository") == "payments-service"
    needs_docs = context is not None and context.get("needs_docs", False)
    return define_deep_agent(
        name="open-swe",
        model="openai:gpt-6.1-sol",
        mcp=[mcp] if needs_docs else [],
        sandbox=define_sandbox(default_timeout=600) if python_service else sandbox,
        context_schema=AppContext,
    )
```

选择记忆会覆盖当前运行的项目记忆声明。用户记忆仍只为已验证身份的用户挂载。参见[为每次运行选择记忆层](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md#select-layers-for-each-run)。

### 保持工厂可重复运行 {#keep-the-factory-repeatable}

Managed Deep Agents 在每次运行开始时调用工厂，也会在恢复或重试时再次调用。Agent Server 读取模式和状态时也会调用它。请遵循以下规则：

* **不要产生副作用**：相同上下文应返回相同定义。不要在工厂中创建记录、调用外部 API 或修改共享状态。
* **保证中断稳定**：每种配置中都保留可能触发中断的中间件。恢复运行时，触发中断的中间件必须仍然存在。
* **使用内联名称**：将 `name` 设置为内联字符串。`mda build` 不调用工厂就能读取它，并将其用作图 ID 和默认部署名。
* **安装模型依赖**：为工厂可能返回的每个模型安装对应的集成包。构建过程不会自动发现这些包。

如果要在一次运行的多次模型调用之间改变行为，请使用[自定义中间件](https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware.md)。

### 缓存已编译的图 {#cache-compiled-graphs}

`cached_agent` 保留工厂编译出的图，在后续使用同样参数的运行中复用。如果不使用它，工厂会为每次运行重新编译图，每次运行都必须等待编译。

`keyed_by` 以可序列化为 JSON 的形式返回图所依赖的参数。Managed Deep Agents 为每个不同的值编译一张图。工厂只会收到这些参数，因此凭据等每次运行独有的数据，应在工具或中间件中读取。

> [!NOTE]
>
> `cached_agent` 需要 `managed-deepagents>=0.10.2`。

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import ManagedServerRuntime, cached_agent, define_deep_agent

PROMPTS = {"support": "Answer support questions.", "sales": "Answer sales questions."}


def agent_params(runtime: ManagedServerRuntime) -> dict:
    execution = runtime.execution_runtime
    context = (execution.context if execution is not None else None) or {}
    return {"mode": context.get("mode", "support")}


@cached_agent(keyed_by=agent_params)
def agent(params: dict):
    return define_deep_agent(
        name="assistant",
        model="openai:gpt-5.5",
        instructions=PROMPTS[params["mode"]],
    )
```

## 使用 LLM Gateway {#use-llm-gateway}

可使用 [LLM Gateway](https://docs.langchain.com/langsmith/llm-gateway.md) 为模型调用应用速率限制、回退等策略。

给网关模型 ID 加上 `langsmith:` 前缀：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_deep_agent

agent = define_deep_agent(
    name="my-agent",
    model="langsmith:moonshotai/kimi-k3",
)
```

> [!NOTE]
>
> 网关模型 ID 用斜杠分隔提供商和模型（`langsmith:provider/model-name`）。直接调用提供商的模型字符串使用冒号（`provider:model-name`）。

网关按模型 ID 路由每次请求。`moonshotai/kimi-k3` 是 LangChain 托管的模型，不需要提供商密钥，使用 [Gateway Credits](https://docs.langchain.com/langsmith/llm-gateway-credits.md)。如果模型 ID 以工作区已配置的提供商开头，例如 `anthropic/claude-opus-5`，则会使用该[提供商密钥](https://docs.langchain.com/langsmith/llm-gateway-provider-authentication.md#add-a-provider-key)，并在你自己的提供商账户上计费。

更多信息见 [LLM Gateway](https://docs.langchain.com/langsmith/llm-gateway.md)。

如果希望新项目从一开始就使用 Gateway，请在初始化时传入 `--gateway`：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
mda init my-agent --gateway
```

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-agent-definition.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
