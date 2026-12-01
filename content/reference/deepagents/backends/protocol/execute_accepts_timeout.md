---
source: https://reference.langchain.com/python/deepagents/backends/protocol/execute_accepts_timeout
title: execute_accepts_timeout
kind: function
descriptionZh: 检查后端类的 execute 方法是否接受 timeout 关键字参数。
qualifiedName: deepagents.backends.protocol.execute_accepts_timeout
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/protocol.py#L980
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

检查后端类的 `execute` 方法是否接受 `timeout` 关键字参数。

较早的后端软件包没有设置 SDK 依赖的最低版本，可能不支持后来加入 [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol) 的 `timeout`。结果按类缓存，避免反复检查签名。

## 签名 {#signature}

```python
execute_accepts_timeout(
    cls: type[SandboxBackendProtocol],
) -> bool
```

## 参数 {#parameters}

- `cls`：要检查的沙箱后端类。

## 返回值 {#returns}

签名中声明了名为 `timeout` 的参数时返回 `True`，否则返回 `False`。如果无法检查签名，会记录警告并返回 `False`。
