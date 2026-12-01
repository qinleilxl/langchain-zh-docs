---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/aexecute
title: aexecute
kind: method
descriptionZh: execute() 的异步版本。
qualifiedName: deepagents.backends.composite.CompositeBackend.aexecute
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L852
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`execute()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/execute) 的异步版本。

## 签名 {#signature}

```python
async def aexecute(
    self,
    command: str,
    *,
    timeout: int | None = None,
) -> ExecuteResponse: ...
```

## 参数 {#parameters}

- <span id="command"></span>`command`：要执行的完整 Shell 命令字符串。
- <span id="timeout"></span>`timeout`：最长等待时间，单位为秒；为 `None` 时使用后端默认超时时间。

## 返回值 {#returns}

返回 `ExecuteResponse`，包含输出、退出码和截断标记。

## 异常 {#raises}

`NotImplementedError`：默认后端不实现 `SandboxBackendProtocol`，不能执行命令。
