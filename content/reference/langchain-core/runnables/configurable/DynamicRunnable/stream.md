---
source: https://reference.langchain.com/python/langchain-core/runnables/configurable/DynamicRunnable/stream
title: stream
kind: method
descriptionZh: 根据配置准备组件，再生成其同步输出流。
qualifiedName: langchain_core.runnables.configurable.DynamicRunnable.stream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/configurable.py#L236
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据配置准备组件，再生成其同步输出流。

## 签名 {#signature}

```python
def stream(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any | None) -> Iterator[Output]:
    ...
```
