---
source: https://reference.langchain.com/python/deepagents/middleware/filesystem/supports_execution
title: supports_execution
kind: function
descriptionZh: 检查后端是否支持执行命令。
qualifiedName: deepagents.middleware.filesystem.supports_execution
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/filesystem.py#L1789
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

检查后端是否支持执行命令。

对于 [`CompositeBackend`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend)，检查其默认后端；否则检查所传入的后端是否实现 [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol)。

## 签名 {#signature}

```python
supports_execution(
    backend: BackendProtocol,
) -> bool
```

## 参数 {#parameters}

- `backend`：要检查的后端。

## 返回值 {#returns}

支持时返回 `True`，否则返回 `False`。
