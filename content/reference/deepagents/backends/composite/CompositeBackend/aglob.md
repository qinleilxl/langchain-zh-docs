---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/aglob
title: aglob
kind: method
descriptionZh: glob() 的异步版本。
qualifiedName: deepagents.backends.composite.CompositeBackend.aglob
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L665
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`glob()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/glob) 的异步版本。

## 签名 {#signature}

```python
async def aglob(self, pattern: str, path: str | None = None) -> GlobResult: ...
```

## 参数 {#parameters}

- <span id="pattern"></span>`pattern`：用来匹配文件路径的 glob 模式。
- <span id="path"></span>`path`：搜索的起始目录。

## 返回值 {#returns}

返回包含匹配文件的 `GlobResult`；结果也可包含截断信息或错误。
