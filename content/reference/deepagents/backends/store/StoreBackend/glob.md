---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/glob
title: glob
kind: method
descriptionZh: 在存储中查找符合 glob 模式的文件。
qualifiedName: deepagents.backends.store.StoreBackend.glob
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L621
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

在存储中查找符合 glob 模式的文件。匹配遵循 [`glob()`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol/glob) 的约定。例如，裸模式 `*.py` 匹配任意深度的基本文件名。

## 签名 {#signature}

```python
def glob(self, pattern: str, path: str | None = None) -> GlobResult: ...
```

## 参数 {#parameters}

- <span id="pattern"></span>`pattern`：用来匹配文件路径的 glob 模式。
- <span id="path"></span>`path`：搜索的起始目录。

## 返回值 {#returns}

返回 `GlobResult`。匹配器拒绝模式时返回 `GlobResult(error=...)`，不抛出异常。
