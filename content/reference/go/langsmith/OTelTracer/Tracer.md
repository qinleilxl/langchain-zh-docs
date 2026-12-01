---
title: "Tracer"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/OTelTracer/Tracer"
status: "translated"
qualifiedName: "langsmith.OTelTracer.Tracer"
descriptionZh: "从底层 OpenTelemetry 提供程序获取指定名称的跟踪器。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracer.go#L258"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (t *OTelTracer) Tracer(name string) trace.Tracer
```

## 说明

从底层 OpenTelemetry 提供程序获取指定名称的跟踪器。

返回的 `trace.Tracer` 可用于创建 span。该方法不创建新的跟踪器提供程序。

## 参数 {#parameters}

### `name` {#name}

`string`：传给底层提供程序的跟踪器名称。
