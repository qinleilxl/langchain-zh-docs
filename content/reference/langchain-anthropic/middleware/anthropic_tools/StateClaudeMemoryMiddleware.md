---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeMemoryMiddleware"
title: "StateClaudeMemoryMiddleware"
kind: "class"
descriptionZh: "基于状态的记忆工具中间件。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.anthropic_tools.StateClaudeMemoryMiddleware"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/anthropic_tools.py#L638"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

基于状态的记忆工具中间件。

提供 Anthropic 的记忆工具，并将文件存储在 LangGraph 状态中。文件会在同一会话线程内保留。

要求路径以 `/memories` 开头，并注入 Anthropic 推荐的系统提示词。


## 签名 {#signature}


~~~python
StateClaudeMemoryMiddleware(
    self,
    *,
    allowed_path_prefixes: Sequence[str] | None = None,
    system_prompt: str = MEMORY_SYSTEM_PROMPT,
)
~~~


## 说明 {#description}

**示例：**


~~~python
from langchain.agents import create_agent
from langchain.agents.middleware import StateMemoryToolMiddleware

agent = create_agent(
    model=model,
    tools=[],
    middleware=[StateMemoryToolMiddleware()],
)
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="allowed_path_prefixes"></span>`allowed_path_prefixes` | `Sequence[str] \| None` | 否 | 允许的路径前缀列表，可省略。传入 `None` 时，使用 `['/memories']`。 |
| <span id="system_prompt"></span>`system_prompt` | `str` | 否 | 要注入的系统提示词。默认值为 Anthropic 推荐的记忆提示词 `MEMORY_SYSTEM_PROMPT`。 |

## 继承 {#extends}

- `_StateClaudeFileToolMiddleware`

## 构造函数 {#constructors}


~~~python
__init__(
    self,
    *,
    allowed_path_prefixes: Sequence[str] | None = None,
    system_prompt: str = MEMORY_SYSTEM_PROMPT,
) -> None
~~~

| 名称 | 类型 |
|---|---|
| `allowed_path_prefixes` | `Sequence[str] \| None` |
| `system_prompt` | `str` |

## 相关指南 {#related-docs}

- [Anthropic 中间件集成](https://docs.langchain.com/oss/python/integrations/middleware/anthropic)
