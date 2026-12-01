---
source: https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware
title: SubAgentMiddleware
kind: class
descriptionZh: 通过 task 工具委派工作给同步子智能体。
status: translated
qualifiedName: deepagents.middleware.subagents.SubAgentMiddleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/subagents.py#L1031
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

让智能体通过 `task` 工具使用子智能体的中间件。

它为智能体添加 `task` 工具，用于调用子智能体。

子智能体适用于需要多步处理或大量上下文的复杂任务。它可以独立完成多步工作，再把清晰简洁的结果返回给主智能体。

不同领域的子智能体也可只配备相应的工具，专注于较窄的任务范围。

## 签名 {#signature}

```python
SubAgentMiddleware(
    self,
    *,
    backend: BackendProtocol,
    subagents: Sequence[SubAgent | CompiledSubAgent],
    system_prompt: str | None = None,
    task_description: str | None = None,
    private_state_keys: frozenset[str] | None = None,
    state_schema: type | None = None,
)
```

## 说明和示例 {#description}

**示例：**

```python
from deepagents.middleware import SubAgentMiddleware
from langchain.agents import create_agent

agent = create_agent(
    "openai:gpt-5.5",
    middleware=[
        SubAgentMiddleware(
            backend=my_backend,
            subagents=[
                {
                    "name": "researcher",
                    "description": "Research agent",
                    "system_prompt": "You are a researcher.",
                    "model": "openai:gpt-5.5",
                    "tools": [search_tool],
                }
            ],
        )
    ],
)
```

## 参数 {#parameters}

### `backend` {#backend}

类型：`BackendProtocol`。必填。

用于文件操作和命令执行的后端。

### `subagents` {#subagents}

类型：`Sequence[SubAgent | CompiledSubAgent]`。必填。

配置齐全的子智能体列表。每个 `SubAgent` 必须指定 `model` 和 `tools`。各子智能体单独配置的 `interrupt_on` 会生效。

### `system_prompt` {#system_prompt}

类型：`str | None`。可选。默认值：`None`。

追加到主智能体系统提示词中的说明，告诉它如何使用 `task` 工具。

### `task_description` {#task_description}

类型：`str | None`。可选。默认值：`None`。

自定义的 `task` 工具描述。

### `state_schema` {#state_schema}

类型：`type | None`。可选。默认值：`None`。

图的基础状态架构，在编译原始 `SubAgent` 配置时传给其可运行对象。未设置时使用 `create_agent` 的默认值。`CompiledSubAgent` 不受影响，此类对象的状态架构由调用方负责。

## 继承 {#extends}

- `AgentMiddleware[Any, ContextT, ResponseT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    *,
    backend: BackendProtocol,
    subagents: Sequence[SubAgent | CompiledSubAgent],
    system_prompt: str | None = None,
    task_description: str | None = None,
    private_state_keys: frozenset[str] | None = None,
    state_schema: type | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `backend` | `BackendProtocol` |
| `subagents` | `Sequence[SubAgent \| CompiledSubAgent]` |
| `system_prompt` | `str \| None` |
| `task_description` | `str \| None` |
| `private_state_keys` | `frozenset[str] \| None` |
| `state_schema` | `type \| None` |

## 属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware/trace_policy)：默认从追踪记录中省略钩子输入。可通过 `TracePolicy` 覆盖。
- <span id="member-subagent_names-1"></span>[`subagent_names: frozenset[str]`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware/subagent_names)：声明的子智能体名称。此属性是公开的，流式处理方无需检查 `task` 工具的闭包即可获取。
- <span id="member-system_prompt-2"></span>[`system_prompt`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware/system_prompt)
- <span id="member-tools-3"></span>[`tools: list`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware/tools)
- <span id="member-private_state_keys-4"></span>[`private_state_keys: frozenset[str]`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware/private_state_keys)：调用子智能体前，从父智能体状态移除的键。

## 方法 {#methods}

- <span id="member-wrap_model_call-0"></span>[`wrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware/wrap_model_call)：更新系统消息，加入使用子智能体的说明。
- <span id="member-awrap_model_call-1"></span>[`awrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware/awrap_model_call)：异步更新系统消息，加入使用子智能体的说明。
