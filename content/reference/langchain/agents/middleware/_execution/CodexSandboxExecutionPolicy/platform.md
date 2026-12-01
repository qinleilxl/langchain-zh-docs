---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/CodexSandboxExecutionPolicy/platform"
title: "platform"
qualifiedName: "langchain.agents.middleware._execution.CodexSandboxExecutionPolicy.platform"
descriptionZh: "要使用的沙箱平台。默认 `'auto'` 根据主机自动判断，也可指定 `'macos'` 或 `'linux'`。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L207"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

要使用的沙箱平台。默认 `'auto'` 根据主机自动判断，也可指定 `'macos'` 或 `'linux'`。

## 签名 {#signature}

```python
platform: typing.Literal['auto', 'macos', 'linux'] = 'auto'
```

**说明：** 当前实现使用 `sys.platform` 自动判断宿主平台；这只选择启动方式，并不保证环境具备沙箱运行所需的权限或内核功能。
