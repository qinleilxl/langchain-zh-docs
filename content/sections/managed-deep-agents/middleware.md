---
title: "Add custom middleware to Managed Deep Agents"
titleZh: "为 Managed Deep Agents 添加自定义中间件"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware"
descriptionZh: "为托管智能体添加内置或自定义中间件。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 为 Managed Deep Agents 添加自定义中间件

> 为托管智能体添加内置或自定义中间件。

中间件可以在模型调用、工具调用及智能体生命周期的各个阶段中加入行为。与[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)一样，MDA 不会自动发现中间件。请导入中间件，并把它传给智能体定义。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

把自定义中间件放到 `middleware/` 下，在智能体入口中导入，并传给智能体定义：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
  middleware/
    audit.py
```

完整目录布局见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

`backend`、`store`、`checkpointer`、`memory`、`skills` 和系统提示词仍由托管运行时负责。中间件应只处理模型调用、工具调用和生命周期钩子周围的智能体行为。

## 添加中间件 {#add-middleware}

你可以用中间件隐去可识别个人身份的信息、限制调用次数、重试失败、设置模型回退、动态选择模型，或记录和检查工具调用。

**1. 使用预置中间件**

可以直接在智能体定义中使用 LangChain 的[预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md)：

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents.middleware import ModelCallLimitMiddleware, PIIMiddleware
from managed_deepagents import define_deep_agent

agent = define_deep_agent(
    name="support-agent",
    model="openai:gpt-6.1-sol",
    middleware=[
        PIIMiddleware("email", strategy="redact", apply_to_input=True),
        ModelCallLimitMiddleware(run_limit=50),
    ],
)
```

**2. 定义自定义中间件（可选）**

若需更灵活的控制，可以在本地模块中定义[自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom.md)。

> [!NOTE]
>
> 中间件是 LangChain 共用的基础组件。Managed Deep Agents 总是通过 `ainvoke` 和 `astream` 调用智能体，所以自定义中间件必须使用异步钩子。使用 `invoke` 或 `stream` 调用 [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview.md) 时，仍可用同步钩子。

```python middleware/audit.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from collections.abc import Awaitable, Callable

from langchain.agents.middleware import wrap_tool_call
from langchain.messages import ToolMessage
from langchain.tools.tool_node import ToolCallRequest
from langgraph.types import Command


@wrap_tool_call
async def log_tool_calls(
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], Awaitable[ToolMessage | Command]],
) -> ToolMessage | Command:
    print(f"Calling tool: {request.tool_call['name']}")
    result = await handler(request)
    print(f"Finished tool: {request.tool_call['name']}")
    return result
```

在项目根目录的智能体入口中导入中间件，再把它传入 `middleware` 列表：

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_deep_agent

from middleware.audit import log_tool_calls

agent = define_deep_agent(
    name="support-agent",
    model="openai:gpt-6.1-sol",
    middleware=[log_tool_calls],
)
```

中间件的导入方式与普通本地 Python 项目相同。

## 使用运行时上下文 {#use-runtime-context}

中间件可以通过常规 LangChain 运行时 API 读取各次运行的上下文。对于默认不应进入模型提示词的用户 ID、组织 ID、功能开关、请求元数据或凭据，可通过上下文传递。

示例见[自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom.md)。

关于 Managed Deep Agents 添加的调用者、渠道和沙盒字段，请参阅[运行时](https://docs.langchain.com/langsmith/python/managed-deep-agents-runtime.md)。

如果要在中间件钩子中读写线程沙盒内的文件，请使用 `runtime.backend`。参见[从代码读写沙盒文件](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md#read-and-write-sandbox-files-from-code)。

## 部署 {#deployment}

`mda dev` 和 `mda deploy` 会将项目文件复制到编译产物，包括 `middleware/` 下的模块。中间件不会同步到 Context Hub，而是随智能体代码一同部署。

## 何时使用中间件 {#when-to-use-middleware}

| 概念 | 类型 | 如何提供给智能体 |
| - | - | - |
| **中间件** | 应用代码 | 导入后传给智能体定义 |
| **[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)** | 应用代码 | 导入后传给智能体定义 |
| **[指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md)** | 托管上下文 | 始终生效的系统提示词 |

更多信息见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-middleware.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
