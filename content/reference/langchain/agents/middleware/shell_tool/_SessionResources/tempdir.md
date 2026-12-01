---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/_SessionResources/tempdir"
title: "tempdir"
qualifiedName: "langchain.agents.middleware.shell_tool._SessionResources.tempdir"
descriptionZh: "由中间件创建并负责清理的临时目录；使用外部指定的工作目录时为 `None`。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L86"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

由中间件创建并负责清理的临时目录；使用外部指定的工作目录时为 `None`。

## 签名 {#signature}

```python
tempdir: tempfile.TemporaryDirectory[str] | None
```
