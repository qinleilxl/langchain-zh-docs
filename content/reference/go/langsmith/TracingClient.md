---
title: "TracingClient"
kind: "type"
source: "https://reference.langchain.com/go/langsmith/TracingClient"
status: "translated"
qualifiedName: "langsmith.TracingClient"
descriptionZh: "向 LangSmith 的 multipart 写入端点发送运行记录。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracing.go#L9"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type TracingClient = langsmithtracing.TracingClient
```

## 说明

向 LangSmith 的 multipart 写入端点发送运行记录。

该类型是 `langsmithtracing.TracingClient` 的别名。用 [`NewTracingClient`](https://reference.langchain.com/go/langsmith/NewTracingClient) 创建独立实例，调用 `CreateRun` 或 `UpdateRun` 将操作加入队列，最后调用 `Close` 处理待发送操作。只做 REST 调用时无需单独创建此类型。
