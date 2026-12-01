---
source: https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware
title: MemoryMiddleware
kind: class
descriptionZh: 从 AGENTS.md 加载记忆并加入系统提示词。
status: translated
qualifiedName: deepagents.middleware.memory.MemoryMiddleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/memory.py#L179
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

从 `AGENTS.md` 文件中加载智能体记忆的中间件。

从已配置的来源加载记忆内容并注入系统提示词。可以加载多个来源并合并其内容。完整参数见构造函数。

## 签名 {#signature}

```python
MemoryMiddleware(
    self,
    *,
    backend: BackendProtocol,
    sources: list[str],
    add_cache_control: bool = False,
    system_prompt: str | None = MEMORY_SYSTEM_PROMPT,
)
```

## 参数 {#parameters}

### `backend` {#backend}

类型：`BackendProtocol`。必填。

用于读取记忆来源的后端实例。

### `sources` {#sources}

类型：`list[str]`。必填。

要加载的记忆文件路径列表，例如 `["~/.deepagents/AGENTS.md", "./.deepagents/AGENTS.md"]`。显示名称从路径自动生成。按列表顺序加载来源。

### `add_cache_control` {#add_cache_control}

类型：`bool`。可选。默认值：`False`。

设为 `True` 且请求模型为 `ChatAnthropic` 时，给最后一个系统消息内容块添加 `cache_control: {"type": "ephemeral"}`，形成第二个提示词缓存断点。它与 `AnthropicPromptCachingMiddleware` 在静态系统提示词上添加的断点配合，使记忆块的边界在多轮对话间仍可缓存（否则，更新记忆会使前缀缓存失效）。对非 Anthropic 模型不生效；Bedrock 和 Vertex 封装也不适用。

### `system_prompt` {#system_prompt}

类型：`str | None`。可选。默认值：`MEMORY_SYSTEM_PROMPT`。

系统提示词的片段模板，必须包含 `{agent_memory}` 占位符，以便运行时替换记忆内容。传入 `None` 将不追加该片段，但仍会把记忆加载到 `state["memory_contents"]`。

## 继承 {#extends}

- `AgentMiddleware[MemoryState, ContextT, ResponseT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    *,
    backend: BackendProtocol,
    sources: list[str],
    add_cache_control: bool = False,
    system_prompt: str | None = MEMORY_SYSTEM_PROMPT,
) -> None
```

| 名称 | 类型 |
|------|------|
| `backend` | `BackendProtocol` |
| `sources` | `list[str]` |
| `add_cache_control` | `bool` |
| `system_prompt` | `str \| None` |

## 属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware/trace_policy)：默认从追踪记录中省略钩子输入。可通过 `TracePolicy` 覆盖。
- <span id="member-state_schema-1"></span>[`state_schema: MemoryState`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware/state_schema)
- <span id="member-sources-2"></span>[`sources: sources`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware/sources)
- <span id="member-system_prompt-3"></span>[`system_prompt: system_prompt`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware/system_prompt)

## 方法 {#methods}

- <span id="member-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware/before_agent)：智能体执行前同步加载记忆。读取所有配置的来源并存入状态；状态已有记忆时不重新加载。
- <span id="member-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware/abefore_agent)：智能体执行前异步加载记忆。读取所有配置的来源并存入状态；状态已有记忆时不重新加载。
- <span id="member-modify_request-2"></span>[`modify_request()`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware/modify_request)：将记忆内容注入系统消息。
- <span id="member-wrap_model_call-3"></span>[`wrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware/wrap_model_call)：包装模型调用，将记忆注入系统提示词。
- <span id="member-awrap_model_call-4"></span>[`awrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware/awrap_model_call)：异步包装模型调用，将记忆注入系统提示词。
