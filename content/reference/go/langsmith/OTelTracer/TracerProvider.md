---
title: "TracerProvider"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/OTelTracer/TracerProvider"
status: "translated"
qualifiedName: "langsmith.OTelTracer.TracerProvider"
descriptionZh: "返回底层 OpenTelemetry 跟踪器提供程序。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracer.go#L253"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (t *OTelTracer) TracerProvider() trace.TracerProvider
```

## 说明

返回底层 OpenTelemetry 跟踪器提供程序。

返回值遵循 OpenTelemetry 的 `trace.TracerProvider` 接口。它是创建包装器时传入或由包装器新建的同一个提供程序。
