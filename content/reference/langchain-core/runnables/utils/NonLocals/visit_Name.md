---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/NonLocals/visit_Name
title: visit_Name
kind: method
descriptionZh: 记录名称是用作读取还是写入，以识别外部作用域中的引用。
qualifiedName: langchain_core.runnables.utils.NonLocals.visit_Name
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L264
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

访问语法树中的名称节点。

## 签名 {#signature}

```python
def visit_Name(self, node: ast.Name) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="node"></span>`node` | `ast.Name` | 是 | 要访问的语法树节点。 |
