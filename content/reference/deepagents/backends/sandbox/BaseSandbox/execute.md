---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/execute
title: execute
kind: method
descriptionZh: 在沙箱中执行命令。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.execute
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1631
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

在沙箱中执行命令。这是由具体沙箱提供的抽象方法。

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
