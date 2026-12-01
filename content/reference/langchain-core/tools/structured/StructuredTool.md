---
source: https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool
title: StructuredTool
kind: class
descriptionZh: 支持任意数量输入参数的工具。
qualifiedName: langchain_core.tools.structured.StructuredTool
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/structured.py#L93
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

接受结构化输入，可包装带多个参数的函数。

## 签名 {#signature}

```python
StructuredTool(
    self,
    **kwargs: Any,
)
```

## 继承关系 {#extends}

- `BaseTool`

## 属性 {#properties}

- `description`
- `args_schema`
- `func`
- `coroutine`

## 方法 {#methods}

- [`ainvoke()`](https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool/ainvoke)
- [`from_function()`](https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool/from_function)
