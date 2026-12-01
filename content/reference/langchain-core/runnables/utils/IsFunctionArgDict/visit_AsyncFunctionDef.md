---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/IsFunctionArgDict/visit_AsyncFunctionDef
title: visit_AsyncFunctionDef
kind: method
descriptionZh: 访问异步函数定义，并收集第一个参数上作为字典访问的键。
qualifiedName: langchain_core.runnables.utils.IsFunctionArgDict.visit_AsyncFunctionDef
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L243
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

访问异步函数定义。

## 签名 {#signature}

```python
def visit_AsyncFunctionDef(self, node: ast.AsyncFunctionDef) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="node"></span>`node` | `ast.AsyncFunctionDef` | 是 | 要访问的语法树节点。 |
