---
source: "https://reference.langchain.com/python/langchain/agents/middleware/file_search/FilesystemFileSearchMiddleware"
title: "FilesystemFileSearchMiddleware"
kind: "class"
descriptionZh: "为智能体提供本地文件系统中的 Glob 和 Grep 搜索。"
qualifiedName: "langchain.agents.middleware.file_search.FilesystemFileSearchMiddleware"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/file_search.py#L108"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

为智能体提供本地文件系统中的 Glob 和 Grep 搜索。

此中间件添加两个用于搜索本地文件系统的工具：

- Glob：按路径模式快速查找文件。
- Grep：用 ripgrep 快速搜索文件内容。没有 ripgrep 时，改用 Python 实现。

## 签名 {#signature}

```python
FilesystemFileSearchMiddleware(
    self,
    *,
    root_path: str,
    use_ripgrep: bool = True,
    max_file_size_mb: int = 10,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="root_path"></span>`root_path` | `str` | 是 | 执行搜索的根目录。 |
| <span id="use_ripgrep"></span>`use_ripgrep` | `bool` | 否 | 是否使用 ripgrep 搜索文件内容。如果 ripgrep 不可用，则改用 Python 实现。 默认值：`True`。 |
| <span id="max_file_size_mb"></span>`max_file_size_mb` | `int` | 否 | 允许搜索的单个文件的大小上限，以 MB 为单位。 默认值：`10`。 |

## 继承关系 {#extends}

- [`AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    root_path: str,
    use_ripgrep: bool = True,
    max_file_size_mb: int = 10,
) -> None:
    ...
```


## 属性 {#properties}

- <span id="member-root_path-0"></span>`root_path`：搜索根目录解析后的绝对路径。
- <span id="member-use_ripgrep-1"></span>`use_ripgrep`：是否优先使用 ripgrep 搜索文件内容。
- <span id="member-max_file_size_bytes-2"></span>`max_file_size_bytes`：文件大小上限，按 `max_file_size_mb * 1024 * 1024` 换算成字节。
- <span id="member-glob_search-3"></span>`glob_search`：按 Glob 路径模式查找匹配文件的工具。
- <span id="member-grep_search-4"></span>`grep_search`：按正则表达式搜索文件内容的工具。
- <span id="member-tools-5"></span>`tools`：此中间件注册的工具列表，包含 `glob_search` 和 `grep_search`。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/state_schema)：传给中间件节点的状态模式。
- <span id="inherited-AgentMiddleware-trace_policy-1"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/trace_policy)：此中间件钩子的可选追踪策略。
- <span id="inherited-AgentMiddleware-transformers-2"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)：中间件注册的流转换器工厂。
- <span id="inherited-AgentMiddleware-name-3"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/name)：此中间件实例的名称。
- <span id="inherited-AgentMiddleware-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent)：智能体开始运行前执行的逻辑。
- <span id="inherited-AgentMiddleware-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent)：智能体开始运行前异步执行的逻辑。
- <span id="inherited-AgentMiddleware-before_model-2"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model)：调用模型前执行的逻辑。
- <span id="inherited-AgentMiddleware-abefore_model-3"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model)：调用模型前异步执行的逻辑。
- <span id="inherited-AgentMiddleware-after_model-4"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_model)：模型调用后执行的逻辑。
- <span id="inherited-AgentMiddleware-aafter_model-5"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_model)：模型调用后异步执行的逻辑。
- <span id="inherited-AgentMiddleware-wrap_model_call-6"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_model_call)：拦截模型调用，可用于重试、缓存或修改请求。
- <span id="inherited-AgentMiddleware-awrap_model_call-7"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_model_call)：异步拦截模型调用，可用于重试、缓存或修改请求。
- <span id="inherited-AgentMiddleware-after_agent-8"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)：智能体完成运行后执行的逻辑。
- <span id="inherited-AgentMiddleware-aafter_agent-9"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)：智能体完成运行后异步执行的逻辑。
- <span id="inherited-AgentMiddleware-wrap_tool_call-10"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call)：拦截工具执行，可用于重试、监控或修改调用。
- <span id="inherited-AgentMiddleware-awrap_tool_call-11"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call)：异步拦截工具执行，可用于重试、监控或修改调用。

## 示例 {#examples}

### 给智能体添加文件搜索工具

```python
from langchain.agents import create_agent
from langchain.agents.middleware import (
    FilesystemFileSearchMiddleware,
)

agent = create_agent(
    model=model,
    tools=[],  # Add tools as needed
    middleware=[
        FilesystemFileSearchMiddleware(root_path="/workspace"),
    ],
)
```


## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
