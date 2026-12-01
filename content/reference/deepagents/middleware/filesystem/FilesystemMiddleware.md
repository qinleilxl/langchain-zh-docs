---
source: https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware
title: FilesystemMiddleware
kind: class
descriptionZh: 为智能体提供文件工具，以及由后端支持的命令执行工具。
status: translated
qualifiedName: deepagents.middleware.filesystem.FilesystemMiddleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/filesystem.py#L1903
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

为智能体提供文件操作和可选命令执行工具的中间件。

添加文件工具 `ls`、`read_file`、`write_file`、`edit_file`、`glob` 和 `grep`。文件可存放在任意实现 [`BackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol) 的后端。

如果后端实现 [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol)，还会向模型提供运行 Shell 命令的 `execute` 工具。其结果在 `ToolMessage.artifact` 中附带 [`ExecuteArtifact`](https://reference.langchain.com/python/deepagents/backends/protocol/ExecuteArtifact) 元数据。

工具结果超过词元阈值时，此中间件会自动把大结果写入文件系统，避免占满上下文窗口。

直接使用 `create_agent` 时，请把 [`UnsupportedContentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/unsupported_content/UnsupportedContentMiddleware) 放在 `middleware` 列表末尾，让模型无法接收的 `read_file` 结果被文字说明替代。`create_deep_agent` 会自动添加此中间件。

## 签名 {#signature}

```python
FilesystemMiddleware(
    self,
    *,
    backend: BackendProtocol | None = None,
    system_prompt: str | None = None,
    custom_tool_descriptions: Mapping[str, str] | None = None,
    tool_token_limit_before_evict: int | None = 20000,
    human_message_token_limit_before_evict: int | None = 50000,
    max_execute_timeout: int = 3600,
    grep_max_count: int | None = 1000,
    tools: list[FsToolName] | Literal['all'] | None = None,
    offload_binary_content: bool = False,
    permissions: list[FilesystemPermission] | None = None,
    _permissions: list[FilesystemPermission] | None = None,
)
```

## 说明和示例 {#description}

**示例：**

```python
from deepagents.middleware.filesystem import FilesystemMiddleware
from deepagents.backends import StateBackend, StoreBackend, CompositeBackend
from langchain.agents import create_agent

# Ephemeral storage only (default, no execution)
agent = create_agent(middleware=[FilesystemMiddleware()])

# With hybrid storage (ephemeral + persistent /memories/)
backend = CompositeBackend(
    default=StateBackend(), routes={"/memories/": StoreBackend(namespace=lambda rt: (rt.server_info.user.identity, "filesystem"))}
)
agent = create_agent(middleware=[FilesystemMiddleware(backend=backend)])

# With sandbox backend (supports execution)
from my_sandbox import DockerSandboxBackend

sandbox = DockerSandboxBackend(container_id="my-container")
agent = create_agent(middleware=[FilesystemMiddleware(backend=sandbox)])
```

## 参数 {#parameters}

### `backend` {#backend}

类型：`BackendProtocol | None`。可选。默认值：`None`。

用于文件存储和可选命令执行的后端。未提供时，使用 [`StateBackend`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend)，将文件临时存放在智能体状态中。需要持久化或混合存储时，可使用 [`CompositeBackend`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend) 配置自定义路由。需要命令执行时，请使用实现 `SandboxBackendProtocol` 的后端。

### `system_prompt` {#system_prompt}

类型：`str | None`。可选。默认值：`None`。

可选，覆盖默认系统提示词。

### `custom_tool_descriptions` {#custom_tool_descriptions}

类型：`Mapping[str, str] | None`。可选。默认值：`None`。

可选，覆盖默认的工具描述。

### `tool_token_limit_before_evict` {#tool_token_limit_before_evict}

类型：`int | None`。可选。默认值：`20000`。

将工具结果移出上下文并写入文件前的词元上限。超过上限时，使用配置的后端写入结果，并用截断的预览及文件引用替换原结果。

## 继承 {#extends}

- `AgentMiddleware[FilesystemState, ContextT, ResponseT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    *,
    backend: BackendProtocol | None = None,
    system_prompt: str | None = None,
    custom_tool_descriptions: Mapping[str, str] | None = None,
    tool_token_limit_before_evict: int | None = 20000,
    human_message_token_limit_before_evict: int | None = 50000,
    max_execute_timeout: int = 3600,
    grep_max_count: int | None = 1000,
    tools: list[FsToolName] | Literal['all'] | None = None,
    offload_binary_content: bool = False,
    permissions: list[FilesystemPermission] | None = None,
    _permissions: list[FilesystemPermission] | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `backend` | `BackendProtocol \| None` |
| `system_prompt` | `str \| None` |
| `custom_tool_descriptions` | `Mapping[str, str] \| None` |
| `tool_token_limit_before_evict` | `int \| None` |
| `human_message_token_limit_before_evict` | `int \| None` |
| `max_execute_timeout` | `int` |
| `grep_max_count` | `int \| None` |
| `tools` | `list[FsToolName] \| Literal['all'] \| None` |
| `offload_binary_content` | `bool` |
| `permissions` | `list[FilesystemPermission] \| None` |
| `_permissions` | `list[FilesystemPermission] \| None` |

## 属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware/trace_policy)：默认从追踪记录中省略钩子输入。可通过 `TracePolicy` 覆盖。
- <span id="member-state_schema-1"></span>[`state_schema: type[FilesystemState]`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware/state_schema)
- <span id="member-backend-2"></span>[`backend`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware/backend)
- <span id="member-tools-3"></span>[`tools`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware/tools)

## 方法 {#methods}

- <span id="member-wrap_model_call-0"></span>[`wrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware/wrap_model_call)：更新系统提示词、过滤工具，并移出过大的 `HumanMessage`。在 `additional_kwargs` 已标有 `lc_evicted_to` 的消息，会在模型请求中替换为截断预览，状态中的内容不变。如果最近一条消息是超过阈值且尚未标记的 `HumanMessage`，会把内容写入后端，并使用 `ExtendedModelResponse` 在状态中标记该消息。
- <span id="member-awrap_model_call-1"></span>[`awrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware/awrap_model_call)：异步更新系统提示词，根据后端能力过滤工具，并将过大的 `HumanMessage` 移到文件系统。详情见 `wrap_model_call()`。
- <span id="member-wrap_tool_call-2"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware/wrap_tool_call)：按需提供媒体访问，并移出过大的工具结果。
- <span id="member-awrap_tool_call-3"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware/awrap_tool_call)：异步按需提供媒体访问，并移出过大的工具结果。

## 相关指南 {#related-docs}

- [内置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
