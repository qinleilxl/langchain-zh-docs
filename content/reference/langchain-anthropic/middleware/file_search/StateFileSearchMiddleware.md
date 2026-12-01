---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware"
title: "StateFileSearchMiddleware"
kind: "class"
descriptionZh: "为存储在状态中的文件提供 Glob 和 Grep 搜索。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.file_search.StateFileSearchMiddleware"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/file_search.py#L89"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

为存储在状态中的文件提供 Glob 和 Grep 搜索。

此中间件添加两个工具，用于搜索状态中的虚拟文件：

- Glob：按路径模式快速查找文件。

- Grep：使用正则表达式快速搜索文件内容。


## 签名 {#signature}


~~~python
StateFileSearchMiddleware(
    self,
    *,
    state_key: str = 'text_editor_files',
)
~~~


## 说明 {#description}

**示例：**


~~~python
from langchain.agents import create_agent
from langchain.agents.middleware import (
    StateTextEditorToolMiddleware,
    StateFileSearchMiddleware,
)

agent = create_agent(
    model=model,
    tools=[],
    middleware=[
        StateTextEditorToolMiddleware(),
        StateFileSearchMiddleware(),
    ],
)
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="state_key"></span>`state_key` | `str` | 否 | 要搜索的状态键。若要搜索记忆工具的文件，请使用 `'memory_files'`。默认值：`'text_editor_files'`。 |

## 继承 {#extends}

- `AgentMiddleware`

## 构造函数 {#constructors}


~~~python
__init__(
    self,
    *,
    state_key: str = 'text_editor_files',
) -> None
~~~

| 名称 | 类型 |
|---|---|
| `state_key` | `str` |

## 属性 {#properties}

- <span id="member-state_schema-0"></span>[`state_schema: AnthropicToolsState`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware/state_schema)
- <span id="member-state_key-1"></span>[`state_key`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware/state_key)
- <span id="member-glob_search-2"></span>[`glob_search`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware/glob_search)
- <span id="member-grep_search-3"></span>[`grep_search`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware/grep_search)
- <span id="member-tools-4"></span>[`tools: list`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware/tools)

## 相关指南 {#related-docs}

- [Anthropic 中间件集成](https://docs.langchain.com/oss/python/integrations/middleware/anthropic)
