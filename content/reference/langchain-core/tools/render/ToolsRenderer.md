---
source: https://reference.langchain.com/python/langchain-core/tools/render/ToolsRenderer
title: ToolsRenderer
kind: attribute
descriptionZh: 把工具列表转换为字符串的可调用对象类型。
qualifiedName: langchain_core.tools.render.ToolsRenderer
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/render.py#L10
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

它接收一个 `list[BaseTool]`，返回描述这些工具的文本字符串。

## 签名 {#signature}

```python
ToolsRenderer = Callable[[list[BaseTool]], str]
```
