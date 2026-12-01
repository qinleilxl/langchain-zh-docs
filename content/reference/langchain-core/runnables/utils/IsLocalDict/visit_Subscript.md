---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/IsLocalDict/visit_Subscript
title: visit_Subscript
kind: method
descriptionZh: 访问下标表达式节点。
qualifiedName: langchain_core.runnables.utils.IsLocalDict.visit_Subscript
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L175
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

访问下标表达式节点。

## 签名 {#signature}

```python
def visit_Subscript(self, node: ast.Subscript) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="node"></span>`node` | `ast.Subscript` | 是 | 要访问的语法树节点。 |
