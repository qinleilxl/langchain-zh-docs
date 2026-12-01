---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/IsLocalDict/visit_Call
title: visit_Call
kind: method
descriptionZh: 访问函数调用表达式节点。
qualifiedName: langchain_core.runnables.utils.IsLocalDict.visit_Call
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L192
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

访问函数调用表达式节点。

## 签名 {#signature}

```python
def visit_Call(self, node: ast.Call) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="node"></span>`node` | `ast.Call` | 是 | 要访问的语法树节点。 |
