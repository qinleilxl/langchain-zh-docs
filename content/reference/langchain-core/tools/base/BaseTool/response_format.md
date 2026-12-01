---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/response_format
title: response_format
kind: attribute
descriptionZh: 指定工具输出如何映射到 ToolMessage。
qualifiedName: langchain_core.tools.base.BaseTool.response_format
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L548
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

工具的响应格式。

设为 `'content'` 时，工具输出作为 `ToolMessage` 的正文；设为 `'content_and_artifact'` 时，工具应返回二元组，对应 `ToolMessage` 的 `(content, artifact)`。

## 签名 {#signature}

```python
response_format: Literal['content', 'content_and_artifact'] = 'content'
```
