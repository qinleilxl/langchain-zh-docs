---
title: "NewTracingClient"
kind: "variable"
source: "https://reference.langchain.com/go/langsmith/NewTracingClient"
status: "translated"
qualifiedName: "langsmith.NewTracingClient"
descriptionZh: "创建独立的 multipart 追踪客户端。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracing.go#L57"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
var NewTracingClient = langsmithtracing.NewTracingClient
```

## 说明

创建独立的 multipart 追踪客户端。

一般直接使用 [`CreateRun`](https://reference.langchain.com/go/langsmith/Client/CreateRun) 和 [`UpdateRun`](https://reference.langchain.com/go/langsmith/Client/UpdateRun) 即可。这两个方法会在首次使用时才建立底层追踪客户端，因此只调用 REST API 的客户端不必启动追踪组件。

该符号是 `langsmithtracing.NewTracingClient` 的函数变量别名。追踪采样环境变量已设置但取值无效时，构造函数返回错误。

此函数别名对应的签名：

```go
func NewTracingClient(ctx context.Context, opts ...Option) (*TracingClient, error)
```

## 返回值

返回独立的 `*TracingClient`，或返回初始化错误。
