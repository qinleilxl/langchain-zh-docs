---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/_SessionResources/finalizer"
title: "finalizer"
qualifiedName: "langchain.agents.middleware.shell_tool._SessionResources.finalizer"
descriptionZh: "释放本次运行资源的终结器；负责关闭 Shell 会话并清理它所拥有的临时目录。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L88"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

释放本次运行资源的终结器；负责关闭 Shell 会话并清理它所拥有的临时目录。

## 签名 {#signature}

```python
finalizer: weakref.finalize = field(init=False, repr=False)
```
