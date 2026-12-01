---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/OnParsingFailure"
title: "OnParsingFailure"
qualifiedName: "langchain.agents.middleware.tool_selection.OnParsingFailure"
descriptionZh: "选择模型持续返回格式错误的响应时采取的行为。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_selection.py#L40"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

选择模型持续返回格式错误的响应时采取的行为。

可采用以下任一形式：
- `'error'`：抛出 `ValueError`（默认）。
- `'none'`：不选择任何工具。
- `'all'`：选择全部可用工具。
- 传入一个 `list[str]`，列出备用工具名称。
- 传入一个可调用对象，接收最后一次格式错误的响应，并返回要使用的工具名称。

## 签名 {#signature}

```python
OnParsingFailure = Literal['error', 'none', 'all'] | list[str] | Callable[[Any], list[str]]
```
