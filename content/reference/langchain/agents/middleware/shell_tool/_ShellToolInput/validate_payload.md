---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/_ShellToolInput/validate_payload"
title: "validate_payload"
qualifiedName: "langchain.agents.middleware.shell_tool._ShellToolInput.validate_payload"
descriptionZh: "验证本次调用提供了命令或请求重启，两者不能同时指定。通过时返回当前输入对象，否则抛出 `ValueError`。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L507"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

验证本次调用提供了命令或请求重启，两者不能同时指定。通过时返回当前输入对象，否则抛出 `ValueError`。

## 签名 {#signature}

```python
def validate_payload(
    self,
) -> _ShellToolInput:
    ...
```
