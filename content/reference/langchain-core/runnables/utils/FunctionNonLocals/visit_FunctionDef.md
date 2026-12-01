---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/FunctionNonLocals/visit_FunctionDef
title: visit_FunctionDef
kind: method
descriptionZh: 访问函数定义，收集函数体里读取但未写入的非局部名称。
qualifiedName: langchain_core.runnables.utils.FunctionNonLocals.visit_FunctionDef
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L315
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

访问函数定义节点。

## 签名 {#signature}

```python
def visit_FunctionDef(self, node: ast.FunctionDef) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="node"></span>`node` | `ast.FunctionDef` | 是 | 要访问的语法树节点。 |
