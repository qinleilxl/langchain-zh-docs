---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/als
title: als
kind: method
descriptionZh: ls() 的异步版本。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.als
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1708
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`ls()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/ls) 的异步版本。

通过 `aexecute()` 取得目录列表。

## 签名 {#signature}

```python
async def als(self, path: str) -> LsResult: ...
```

## 参数 {#parameters}

- <span id="path"></span>`path`：以 `/` 开头的绝对目录路径。

## 返回值 {#returns}

返回 `LsResult`，其中包含目录条目或错误。
