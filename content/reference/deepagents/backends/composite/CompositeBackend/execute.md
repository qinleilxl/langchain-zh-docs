---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/execute
title: execute
kind: method
descriptionZh: 通过默认后端执行 Shell 命令。
qualifiedName: deepagents.backends.composite.CompositeBackend.execute
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L814
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

通过默认后端执行 Shell 命令。

文件操作会按路径路由，但命令执行一律交给默认后端；只有默认后端的签名支持时才传递指定的 `timeout`。

## 签名 {#signature}

```python
def execute(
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
