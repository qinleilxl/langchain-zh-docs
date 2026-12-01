---
source: https://reference.langchain.com/python/langchain-core/runnables/base/_ChunkAccumulator/value_for_error
title: value_for_error
kind: method
descriptionZh: 返回 `value`。
qualifiedName: langchain_core.runnables.base._ChunkAccumulator.value_for_error
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L158
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回 `value`。如果合并抛出异常，则返回已经合并的部分。

此方法供异常处理逻辑使用，避免合并失败掩盖正在报告的原始错误。

## 签名 {#signature}

```python
def value_for_error(self) -> Any:
    ...
```
