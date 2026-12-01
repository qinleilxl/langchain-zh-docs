---
title: "WithServiceName"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/WithServiceName"
status: "translated"
qualifiedName: "langsmith.WithServiceName"
descriptionZh: "设置新建 OpenTelemetry 提供程序的服务名称。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracer.go#L64"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func WithServiceName(serviceName string) OTelTracerOption
```

## 说明

设置新建 OpenTelemetry 提供程序的服务名称。

由 `NewOTelTracer` 创建提供程序时，将该值写入 OpenTelemetry 资源的服务名称属性。若通过 `NewOTel` 使用已有提供程序，则不会替换已有的 OpenTelemetry 资源。

## 参数 {#parameters}

### `serviceName` {#serviceName}

`string`：OpenTelemetry 资源的服务名称。
