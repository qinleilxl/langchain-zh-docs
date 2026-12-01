---
source: https://reference.langchain.com/python/deepagents/middleware/summarization/create_summarization_tool_middleware
title: create_summarization_tool_middleware
kind: function
descriptionZh: 使用适配模型的默认值创建手动会话压缩中间件。
status: translated
qualifiedName: deepagents.middleware.summarization.create_summarization_tool_middleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/summarization.py#L2014
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

使用根据模型确定的默认值创建 `SummarizationToolMiddleware`。

此工厂函数先通过 [`create_summarization_middleware`](https://reference.langchain.com/python/deepagents/middleware/summarization/create_summarization_middleware) 构建 `SummarizationMiddleware`，再用 `SummarizationToolMiddleware` 包装它。它支持直接传入模型字符串，省去单独组装的步骤。

## 注册的能力 {#what-you-get}

只注册工具层。包装在内部的 `SummarizationMiddleware` 是工具调用的引擎，不会作为独立中间件运行。智能体得到：

- 可压缩自身上下文窗口的 `compact_conversation` 工具。
- 达到自动摘要触发阈值约 50% 才允许调用的检查，防止过早压缩。

## 与自动摘要配合 {#pairing-with-auto-summarization}

若希望达到触发阈值后自动摘要，还需注册 `SummarizationMiddleware`。`create_deep_agent` 默认已添加它，所以把 `create_summarization_tool_middleware(...)` 放进 `middleware=[...]` 就会同时启用这两层。两层通过 `_summarization_event` 状态键共享状态。

## 签名 {#signature}

```python
create_summarization_tool_middleware(
    model: str | BaseChatModel,
    backend: BackendProtocol,
    *,
    system_prompt: str | None = None,
) -> SummarizationToolMiddleware
```

## 说明和示例 {#description}

**示例：**

使用默认的 `StateBackend`：

```python
from deepagents import create_deep_agent
from deepagents.backends import StateBackend
from deepagents.middleware.summarization import (
    create_summarization_tool_middleware,
)

model = "openai:gpt-5.5"
agent = create_deep_agent(
    model=model,
    middleware=[
        create_summarization_tool_middleware(model, StateBackend()),
    ],
)
```

使用自定义后端实例，例如 Daytona Sandbox：

```python
from daytona import Daytona
from deepagents import create_deep_agent
from deepagents.middleware.summarization import (
    create_summarization_tool_middleware,
)
from langchain_daytona import DaytonaSandbox

sandbox = Daytona().create()
backend = DaytonaSandbox(sandbox=sandbox)
model = "openai:gpt-5.5"
agent = create_deep_agent(
    model=model,
    backend=backend,
    middleware=[
        create_summarization_tool_middleware(model, backend),
    ],
)
```

## 参数 {#parameters}

### `model` {#model}

类型：`str | BaseChatModel`。必填。

聊天模型实例或模型字符串，例如 `"anthropic:claude-sonnet-4-6"`。

### `backend` {#backend}

类型：`BackendProtocol`。必填。

用于持久化对话历史的后端实例。

### `system_prompt` {#system_prompt}

类型：`str | None`。可选。默认值：`None`。

提示模型调用 `compact_conversation` 的系统提示词片段。传入 `None` 时不追加这段提示。

## 返回值 {#returns}

`SummarizationToolMiddleware`

配置好的 `SummarizationToolMiddleware` 实例。
