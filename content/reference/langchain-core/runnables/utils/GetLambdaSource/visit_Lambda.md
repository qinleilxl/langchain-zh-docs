---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/GetLambdaSource/visit_Lambda
title: visit_Lambda
kind: method
descriptionZh: 记录发现的 lambda 表达式数量，并在可用时提取源代码。
qualifiedName: langchain_core.runnables.utils.GetLambdaSource.visit_Lambda
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L357
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

访问 lambda 表达式节点。

## 签名 {#signature}

```python
def visit_Lambda(self, node: ast.Lambda) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="node"></span>`node` | `ast.Lambda` | 是 | 要访问的语法树节点。 |
