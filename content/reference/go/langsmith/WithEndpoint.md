---
title: "WithEndpoint"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/WithEndpoint"
status: "translated"
qualifiedName: "langsmith.WithEndpoint"
descriptionZh: "设置 OpenTelemetry 导出器连接的 LangSmith 端点。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracer.go#L71"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func WithEndpoint(endpoint string) OTelTracerOption
```

## 说明

设置 OpenTelemetry 导出器连接的 LangSmith 端点。

该值传给 OTLP HTTP 导出器作为端点地址。默认端点为 `api.smith.langchain.com`；发送追踪数据的路径为 `/otel/v1/traces`。

## 参数 {#parameters}

### `endpoint` {#endpoint}

`string`：传给 OTLP HTTP 导出器的端点主机，可包含端口。
