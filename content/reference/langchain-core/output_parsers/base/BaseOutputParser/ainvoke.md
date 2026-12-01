---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/base/BaseOutputParser/ainvoke"
title: "ainvoke"
kind: "method"
descriptionZh: "异步调用此输出解析器。"
qualifiedName: "langchain_core.output_parsers.base.BaseOutputParser.ainvoke"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/base.py#L226"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步调用此输出解析器。

## 签名 {#signature}

```python
async def ainvoke(
    self,
    input: str | BaseMessage,
    config: RunnableConfig | None=None,
    **kwargs: Any | None,
) -> T: ...
```
