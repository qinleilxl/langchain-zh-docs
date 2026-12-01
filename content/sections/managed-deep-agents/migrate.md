---
title: "Move from Deep Agents to Managed Deep Agents"
titleZh: "从 Deep Agents 迁移到 Managed Deep Agents"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-migrate"
descriptionZh: "将使用 create_deep_agent 构建的智能体转换为 Managed Deep Agents 项目。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 从 Deep Agents 迁移到 Managed Deep Agents

> 将使用 create_deep_agent 构建的智能体转换为 Managed Deep Agents 项目。

Managed Deep Agents 运行的是你熟悉的 [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview.md) 智能体运行框架。迁移现有智能体只需重新打包，无需重写。工具、中间件和子智能体可以照常使用。你只需更改智能体入口，并将系统提示词、技能和记忆移到项目文件中。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 判断是否需要迁移 {#decide-whether-to-move}

Managed Deep Agents 使用同一框架，因此智能体行为不变，工具、中间件和子智能体的工作方式也一样。迁移会为智能体增加外层能力：Slack 等聊天界面、面向最终用户的 OAuth、定时运行、托管沙盒和持久记忆，都能在项目文件中声明，不用自己搭建、运维对应服务。

如果希望使用这些外围能力而不负责运维，就可以迁移。如果要亲自控制这些能力，则继续使用 Deep Agents。

| | Deep Agents | Managed Deep Agents |
| - | - | - |
| **托管** | 在自有进程或容器中运行智能体，或部署到 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md)。 | LangSmith 会把智能体托管在 [Agent Server](https://docs.langchain.com/langsmith/agent-server-overview.md) 上。只需运行 `mda deploy` 即可部署。 |
| **文件系统和 Shell** | 可用任意[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)：智能体状态、本地磁盘、存储，或你在提供商处配置的[沙盒](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)。 | 在文件中声明一个托管[沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)。LangSmith 会创建沙盒、生成快照，并在空闲时停止它。 |
| **跨对话记忆** | 自己运行存储并接入智能体。 | 添加一个文件即可启用一棵共享[记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md)树。 |
| **最终用户访问第三方服务** | 为每位用户提供并保存凭据。 | [连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)保存工作区密钥并处理 OAuth，最终用户自行授权服务。 |
| **聊天界面** | 自己编写集成。 | [消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md)可对接 Slack 等消息服务。 |
| **定时运行** | 自己运行调度器。 | [定时计划](https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md)执行托管的 Cron 任务。 |
| **智能体外围代码** | 可以自行编写，包括自定义路由和应用代码。 | 只托管智能体。如需自定义路由或应用代码，请使用 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md)。 |

两种方式使用同一个运行框架。新建智能体时，如果想在不管理基础设施的情况下运行生产智能体，可以从 [Managed Deep Agents](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md) 入手。如果已有 Deep Agents SDK 智能体，希望切换到托管运行时，请继续本指南。若想用同一个 Deep Agents 框架自己托管智能体，或运行自定义 [Agent Server](https://docs.langchain.com/langsmith/deployment.md)，请参阅[上线生产](https://docs.langchain.com/oss/python/deepagents/going-to-production)。

## 了解迁移时会改变什么 {#understand-what-changes}

[create\_deep\_agent](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 在你的进程中编译智能体，因此接受后端、存储和检查点组件作为参数。`define_deep_agent` 则返回一个定义，由托管运行时负责编译。定义是配置，不能直接运行。`mda` CLI 在执行 `mda dev` 或 `mda deploy` 时读取它，由运行时补齐托管组件。完整说明见[与 Deep Agents 的关系](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md#relationship-to-deep-agents)。

## 检查哪些内容不能直接迁移 {#check-what-does-not-carry-over}

大多数智能体只需更改入口文件即可迁移。以下四种情况需要先做决定：

* **自定义后端**：Managed Deep Agents 提供智能体的默认后端，即线程范围内的智能体状态，或项目声明的[托管沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)。默认后端不能替换。如果要保留自定义后端，可通过 [`routes`](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition#mount-your-own-backends) 将它挂载到路径前缀，例如 `/documents/`。路由需要 0.10.3 或更高版本。
* **自有存储或检查点组件**：线程、运行和持久化由 [Agent Server](https://docs.langchain.com/langsmith/agent-server-overview.md) 提供。如果智能体依赖某种存储实现，需要把这部分逻辑移到工具或中间件中。
* **自定义应用代码和路由**：Managed Deep Agents 托管的是智能体，不能托管任意 Web 应用。如需定制路由、高级身份验证或智能体外围的应用代码，请改用 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md)。
* **Python 自定义状态模式**：`define_deep_agent` 不接受 `state_schema`，因此扩展了 `DeepAgentState` 的智能体不能原样迁移。TypeScript 的 `defineDeepAgent` 支持 `stateSchema`。

如果上述情况都不适用，智能体逻辑可以直接迁移。

> [accordion] 将 Deep Agents 项目转换为 Managed Deep Agents 项目
>
> 将此代码库中的自行托管 Deep Agents 智能体转换为 Managed Deep Agents（MDA）项目。
>
> **第 1 步：阅读指南**
>
> 请读取并遵循 [https://docs.langchain.com/langsmith/python/managed-deep-agents-migrate.md](https://docs.langchain.com/langsmith/python/managed-deep-agents-migrate.md)，以它为准确定参数映射和项目布局。
>
> **第 2 步：添加 SDK**
>
> 在原地转换项目；不要运行 `mda init`，它只会创建新目录。将 `managed-deepagents` 添加到现有项目清单，固定为 `mda --version` 显示的版本，并保留所有现有依赖。
>
> 对于 Python，如果项目清单设置了 `build-backend = "hatchling.build"`，还要加上 `[tool.hatch.metadata] allow-direct-references = true`。`mda build` 会将依赖重写为路径引用，如果没有这项设置，Hatchling 安装时会拒绝该引用。
>
> **第 3 步：迁移配置**
>
> 找到 `create_deep_agent`（或 `createDeepAgent`）的调用位置，然后：
>
> * 将调用改为项目根目录 `agent.py`（或 `agent.ts`）中的 `define_deep_agent`（或 `defineDeepAgent`），并导出名为 `agent` 的变量。定义调用必须直接写在该文件中，不能从别处重新导出。
> * 添加必填的静态 `name`。使用符合 `[a-zA-Z][a-zA-Z0-9_-]*` 的字符串。
> * 将 `system_prompt` 文本移到智能体入口旁的 `instructions.md` 中，再移除该参数。
> * 将 `skills` 引用的文件移到 `skills/<name>/SKILL.md` 中，再移除该参数。
> * 用根目录的 `memory.py`（或 `memory.ts`）替代 `memory` 参数，在文件中导出值为 `define_memory(scope="agent")` 的 `memory` 变量，然后移除该参数。如果智能体不需要持久记忆，则不创建该文件。提醒用户：这会挂载一棵空树，现有记忆内容必须移到 `instructions.md` 或技能中。
> * 删除 `backend`、`store` 和 `checkpointer`。三者由运行时管理。如果原智能体使用沙盒后端，应改为添加导出 `define_sandbox(...)` 的 `sandbox/` 声明。如果原智能体通过 `CompositeBackend` 路由将路径指向其他后端，请把这些路由移到 `define_deep_agent` 的 `routes` 参数。
> * 原样保留 `model`、`tools`、`middleware`、`subagents`、`permissions`、`cache` 和 `debug`，也保留中断、响应格式和上下文模式参数的原名。请提醒用户，声明 `sandbox/` 的项目运行时会清除 `permissions`，因为文件系统权限规则会使沙盒的 `execute` 工具不可用。
> * 保留工具和中间件模块的原有位置，并继续从智能体入口导入。不要重组项目结构。
>
> **第 4 步：明确处理不支持的功能**
>
> 如果代码库在 Python 中传入 `state_schema`、需要为所有路径（而不只是某个前缀）使用自定义后端，或有自己的服务端路由或应用代码包裹智能体，请暂停并询问用户如何继续。Managed Deep Agents 不支持这些配置，不要自行编造替代方案。
>
> **第 5 步：验证**
>
> 依次运行 `mda build` 和 `mda dev`，确认智能体可以启动并回答测试消息。`mda build` 不验证定义调用，因此未移除的托管参数只有在加载图时才会暴露。报告所有未能迁移的内容。

## 映射参数 {#map-the-parameters}

大多数参数可以保持名称和内容不变，直接传给 `define_deep_agent`，包括 `model`、`tools`、`middleware`、`subagents`、`interrupt_on`、`response_format`、`context_schema`、`cache` 和 `debug`。保留工具和中间件模块的原有位置，并继续从智能体入口导入。

`define_deep_agent` 新增一个必填参数。给 `name` 传入静态字符串，必须以字母开头，而且只能包含字母、数字、下划线或连字符。Managed Deep Agents 把它用作智能体的图 ID 和默认部署名称。

剩余内容要移到项目文件中，或交给运行时处理：

| `create_deep_agent` | 迁移到哪里 | 说明 |
| - | - | - |
| `system_prompt` | `instructions.md` | 将文本移入文件，再移除参数。参见[指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md)。 |
| `skills` | `skills/` | 每个技能一个目录，其中包含 `SKILL.md`。参见[技能](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills.md)。 |
| `memory` | `memory.py` | 导出 `define_memory(scope="agent")`。如果不需要持久记忆，则不创建该文件。参见[记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md)。 |
| `backend` | `sandbox/` 或 `routes` | 声明一个托管沙盒来提供文件系统和 Shell。如果需要保留其他后端，请用 `routes` 将其挂载到路径前缀。参见[沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)和[挂载自定义后端](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md#mount-your-own-backends)。 |
| `permissions` | 保留为参数 | 支持该参数，但项目声明沙盒时会清除它。参见[权限](https://docs.langchain.com/oss/python/deepagents/permissions.md)。 |
| `store`、`checkpointer` | 托管运行时 | 删除这两个参数。 |
| `state_schema` | 无对应项 | `define_deep_agent` 不接受此参数。 |

Deep Agents 后端是可插拔的，托管运行时会提供自己的后端。声明 `sandbox/` 的项目会获得托管沙盒，为智能体提供文件系统和 Shell。未声明的项目使用线程范围内的智能体状态，同时使用只读的 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md) 挂载来提供指令、技能和记忆。这个默认后端不可替换。如需保留某个特定后端，可通过 [`routes`](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition#mount-your-own-backends) 挂载到路径前缀。需要对所有路径使用自有后端的智能体，应继续使用 Deep Agents。

## 迁移智能体 {#move-an-agent}

在原目录转换项目即可。既有目录布局、模块结构和依赖保持不变。`mda build` 会把所需依赖合并到项目清单中，不会替换清单。

如果尚未安装 `mda` CLI，请先参阅[快速开始](https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart.md)。

<Steps>
<Step title="将 SDK 加到项目">
```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add managed-deepagents
```

固定版本使其与 CLI 一致。CLI 版本由 `mda --version` 报告。

如果项目使用 Hatchling 构建，请在 `pyproject.toml` 中允许直接引用：

```toml pyproject.toml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[tool.hatch.metadata]
allow-direct-references = true
```

`mda build` 会将 `managed-deepagents` 依赖重写为指向其准备好的运行时的路径引用，而 Hatchling 默认拒绝这种引用。如果没有该设置，`mda build` 仍能成功，但 `mda dev` 在安装项目时会报错：`Dependency #N of field project.dependencies cannot be a direct reference`。由 `mda init` 初始化的项目不声明构建后端，因此只有转换现有项目时才可能需要该设置。

保留项目已经声明的每项依赖。工具和中间件继续按原来的方式导入。

</Step>
<Step title="重写智能体入口">
按照上表，把调用位置转换到项目根目录名为 `agent.py` 的文件中：

```python agent.py (before) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

from tools.search import internet_search

agent = create_deep_agent(
    model="openai:gpt-5.5",
    tools=[internet_search],
    system_prompt=SYSTEM_PROMPT,
    skills=["/skills/research/"],
    checkpointer=checkpointer,  # yours to construct and wire
)
```

```python agent.py (after) theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_deep_agent

from tools.search import internet_search

agent = define_deep_agent(
    name="research-assistant",
    model="openai:gpt-5.5",
    tools=[internet_search],
)
```

入口必须导出名为 `agent` 的变量，定义调用本身也必须写在该文件中。如果根入口只是从另一个模块重新导出定义，将会失败，而且错误会指向 `name`，而非真正的问题。

除此之外可以使用 `src/` 布局。把包保留在原位置，并从根入口导入即可。

</Step>
<Step title="将提示词、技能和记忆移到文件中">
把系统提示词放进项目根目录的 `instructions.md`。每项技能单独放入 `skills/` 下的一个目录，其中包含一个 `SKILL.md` 文件。

如果智能体需要跨线程保留记忆，请在根目录文件中声明它，并导出名为 `memory` 的变量：

```python memory.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_memory

memory = define_memory(scope="agent")
```

持久记忆需主动启用；没有此文件的项目不会挂载记忆。唯一选项是作用域。`"agent"` 挂载一棵由该部署所有调用者共享的记忆树。要控制智能体记录哪些内容，请在 `instructions.md` 中编写记忆策略。参见[指导智能体记住什么](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md#guide-what-to-remember)。

> [!WARNING]
>
> `define_memory` 会挂载一棵空的记忆树。旧 `memory` 参数指向的文件内容不会迁移，删除这些文件前请把智能体仍需要的内容移到 `instructions.md` 或某个技能中。

</Step>
<Step title="声明沙盒">
对于传入沙盒 `backend` 的智能体，需要改为声明托管沙盒。请创建目录并添加声明：

```python sandbox/__init__.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_sandbox

sandbox = define_sandbox(
    idle_ttl_seconds=600,
    default_timeout=600,
)
```

> [!WARNING]
>
> 声明沙盒会清除 `permissions`。文件系统权限规则会使沙盒的 `execute` 工具不可用，因此运行时会保留 Shell，并移除规则。要约束沙盒中的智能体，请改为限制你提供给它的工具。

要准备快照，请添加 `sandbox/setup.sh`。如果原智能体没有沙盒后端，则跳过这一步。参见[沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)。

</Step>
<Step title="声明身份">
（可选）如果需要为每位调用者分别提供私有线程和下游凭据，请在项目根目录添加身份声明：

```python identity.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import auth, define_identity

identity = define_identity(auth=auth.langsmith_api_key())
```

缺少此文件时，部署不会使用托管身份验证，`mda dev` 会显示 `Identity none`。参见[身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)。

</Step>
<Step title="设置凭据并忽略构建输出">
将模型与工具的 API 密钥放到项目根目录的 `.env` 文件中。从 Shell 导出的值不会被读取。共享工作区密钥和 OAuth 请改用[连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)。

将构建目录加入 `.gitignore`：

```text .gitignore theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
.env
.env.*
.mda/
```

`mda build` 会把整个项目根目录复制到 `.mda/build`，再由 `mda deploy` 上传。智能体入口旁的所有内容都会随智能体部署，所以请把部署不需要的内容移出项目根目录。

</Step>
<Step title="编译并运行">
只编译，不部署：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
mda build
```

然后在本地启动：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
mda dev
```

> [!NOTE]
>
> `mda build` 不会检查定义调用，因此有未移除的托管参数时也会以状态码 0 退出。遗留参数会在 `mda dev` 加载图时触发错误。

参见[本地开发](https://docs.langchain.com/langsmith/python/managed-deep-agents-local-development.md)。

</Step>
<Step title="部署">
上传项目，让 LangSmith 构建并托管：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
mda deploy
```

参见[部署](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)。

> [!TIP]
>
> 如果是新建智能体而不是迁移，请先生成整个项目骨架，包括上面的身份、沙盒、`.env` 和 `.gitignore` 文件：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> mda init research-assistant
> ```
>
> 安装渠道决定编写语言：npm 包生成 TypeScript 骨架，PyPI 包生成 Python 骨架。命令会创建新目录，不会原地转换项目，因此适合从头创建项目，而不是迁移。参见[快速开始](https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart.md)。

</Step>
</Steps>

## 另请参阅 {#see-also}

* [与 Deep Agents 的关系](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md#relationship-to-deep-agents)：说明两个入口为何不同。
* [智能体定义](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md)：完整参数参考。
* [项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)：查看各文件应放在哪里。
* [上线生产](https://docs.langchain.com/oss/python/deepagents/going-to-production)：Deep Agents 的部署选项。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-migrate.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
