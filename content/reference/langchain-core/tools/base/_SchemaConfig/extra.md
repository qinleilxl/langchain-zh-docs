---
source: https://reference.langchain.com/python/langchain-core/tools/base/_SchemaConfig/extra
title: extra
kind: attribute
descriptionZh: 指定由函数生成的工具参数模型如何处理额外字段。
qualifiedName: langchain_core.tools.base._SchemaConfig.extra
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L257
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

是否允许模型包含额外字段。

## 签名 {#signature}

```python
extra: str = 'forbid'
```

默认值为 `'forbid'`，即生成的模型会拒绝未声明的额外字段。
