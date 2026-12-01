---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware/after_agent"
title: "after_agent"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellToolMiddleware.after_agent"
descriptionZh: "智能体完成时，运行配置的关闭命令并释放会话资源。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L686"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

智能体完成时，运行配置的关闭命令并释放会话资源。

## 签名 {#signature}

```python
def after_agent(
    self,
    state: ShellToolState[ResponseT],
    runtime: Runtime[ContextT],
) -> None:
    ...
```

**说明：** 未创建会话资源时直接返回。若有会话资源，即使关闭命令失败也会调用终结器。

## 相关指南 {#related-docs}

- [防护机制](https://docs.langchain.com/oss/python/langchain/guardrails)
- [流式传输](https://docs.langchain.com/oss/python/langchain/streaming)
