---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/utils/Matrix"
title: "Matrix"
qualifiedName: "langchain_core.vectorstores.utils.Matrix"
descriptionZh: "矩阵的内部类型别名，支持嵌套浮点数列表、NumPy 浮点数组列表或单个 NumPy 浮点数组。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/utils.py#L32"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

矩阵的内部类型别名，支持嵌套浮点数列表、NumPy 浮点数组列表或单个 NumPy 浮点数组。

## 签名 {#signature}

```python
Matrix = list[list[float]] | list[npt.NDArray[np.floating]] | npt.NDArray[np.floating]
```
