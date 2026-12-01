---
source: https://reference.langchain.com/python/langchain-core/messages/tool/ToolOutputMixin
title: ToolOutputMixin
kind: class
descriptionZh: 供工具直接返回的对象使用的混入类。
qualifiedName: langchain_core.messages.tool.ToolOutputMixin
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/tool.py#L16
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

供工具直接返回的对象使用的混入类。

如果使用 `ToolCall` 调用自定义 `BaseTool`，而自定义代码的输出不是 `ToolOutputMixin` 的实例，输出会自动转换为字符串并封装到 `ToolMessage` 中。

## 签名 {#signature}

```python
ToolOutputMixin()
```
