---
source: https://reference.langchain.com/python/langchain-core/tools/base/SchemaAnnotationError
title: SchemaAnnotationError
kind: class
descriptionZh: 工具参数模式的类型注解缺失或写法不正确时抛出的异常。
qualifiedName: langchain_core.tools.base.SchemaAnnotationError
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L90
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

缺少 `args_schema` 的类型注解或注解不正确时抛出的异常。

## 签名 {#signature}

```python
SchemaAnnotationError()
```

## 继承关系 {#extends}

- `TypeError`

例如，子类不能把 `args_schema` 的注解写成 `BaseModel` 实例类型；如果该字段持有的是模型类，应使用表示类的类型注解。
