---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/model_copy
title: model_copy
kind: method
descriptionZh: 复制工具并在需要时清除工具调用模式缓存。
qualifiedName: langchain_core.tools.base.BaseTool.model_copy
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L645
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

复制工具；如果 `update` 影响模式，则清空模式缓存。

`model_copy` 将 `update` 直接写入副本的 `__dict__`，不会经过 `__setattr__`；私有属性（包含缓存）也会保留在副本中。因此，只要更新涉及用于生成模式的任一字段，就会在这里清空缓存。

## 签名 {#signature}

```python
def model_copy(
    self, *, update: Mapping[str, Any] | None = None, deep: bool = False
) -> Self:
    ...
```

在这一版本中，这些字段是 `name`、`description` 和 `args_schema`。

## 参数 {#parameters}

- `update`：要写入副本的字段和值。
- `deep`：是否执行深拷贝，默认值为 `False`。

## 返回值 {#returns}

与原工具同类型的副本（`Self`）。
