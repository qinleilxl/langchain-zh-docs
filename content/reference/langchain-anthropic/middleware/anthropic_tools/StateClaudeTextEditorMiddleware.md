---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeTextEditorMiddleware"
title: "StateClaudeTextEditorMiddleware"
kind: "class"
descriptionZh: "基于状态的文本编辑器工具中间件。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.anthropic_tools.StateClaudeTextEditorMiddleware"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/anthropic_tools.py#L599"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

基于状态的文本编辑器工具中间件。

提供 Anthropic 的 `text_editor` 工具，并将文件存储在 LangGraph 状态中。文件会在同一会话线程内保留。


## 签名 {#signature}


~~~python
StateClaudeTextEditorMiddleware(
    self,
    *,
    allowed_path_prefixes: Sequence[str] | None = None,
)
~~~


## 说明 {#description}

**示例：**


~~~python
from langchain.agents import create_agent
from langchain.agents.middleware import StateTextEditorToolMiddleware

agent = create_agent(
    model=model,
    tools=[],
    middleware=[StateTextEditorToolMiddleware()],
)
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="allowed_path_prefixes"></span>`allowed_path_prefixes` | `Sequence[str] \| None` | 否 | 允许的路径前缀列表，可省略。指定后，仅允许使用以这些前缀开头的路径。默认值：`None`。 |

## 继承 {#extends}

- `_StateClaudeFileToolMiddleware`

## 构造函数 {#constructors}


~~~python
__init__(
    self,
    *,
    allowed_path_prefixes: Sequence[str] | None = None,
) -> None
~~~

| 名称 | 类型 |
|---|---|
| `allowed_path_prefixes` | `Sequence[str] \| None` |

## 相关指南 {#related-docs}

- [Anthropic 中间件集成](https://docs.langchain.com/oss/python/integrations/middleware/anthropic)
