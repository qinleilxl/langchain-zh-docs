---
source: https://reference.langchain.com/python/langchain-core/runnables/passthrough/RunnableAssign/stream
title: stream
kind: method
descriptionZh: 流式生成输入字典及映射器输出的片段。
qualifiedName: langchain_core.runnables.passthrough.RunnableAssign.stream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/passthrough.py#L656
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

流式生成输入字典及映射器输出的片段。

## 签名 {#signature}

```python
def stream(self, input: dict[str, Any], config: RunnableConfig | None=None, **kwargs: Any) -> Iterator[dict[str, Any]]:
    ...
```
