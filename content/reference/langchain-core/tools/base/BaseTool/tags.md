---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/tags
title: tags
kind: attribute
descriptionZh: 与每次工具调用关联并传给回调的可选标签。
qualifiedName: langchain_core.tools.base.BaseTool.tags
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L509
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

与工具关联的可选标签列表。

每次调用该工具时都会附带这些标签，并将它们作为参数传给 `callbacks` 中定义的处理器。

例如，可用这些标签标记某个工具实例及其用途。

## 签名 {#signature}

```python
tags: list[str] | None = None
```
