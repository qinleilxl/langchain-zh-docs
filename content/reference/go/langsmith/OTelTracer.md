---
title: "OTelTracer"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/OTelTracer"
status: "translated"
qualifiedName: "langsmith.OTelTracer"
descriptionZh: "管理注册在 OpenTelemetry 跟踪器提供程序上的 LangSmith span 处理器。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracer.go#L85"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type OTelTracer struct
```

## 说明

管理注册在 OpenTelemetry 跟踪器提供程序上的 LangSmith span 处理器。

有两种创建方式：用 [`NewOTel`](https://reference.langchain.com/go/langsmith/NewOTel) 在已有的 `TracerProvider` 上注册 LangSmith 导出器，或用 [`NewOTelTracer`](https://reference.langchain.com/go/langsmith/NewOTelTracer) 创建由包装器拥有的新提供程序。创建方式决定了 [`Shutdown`](https://reference.langchain.com/go/langsmith/OTelTracer/Shutdown) 的关闭范围。

## 方法

### [`TracerProvider`](https://reference.langchain.com/go/langsmith/OTelTracer/TracerProvider) {#member-TracerProvider-0}

```go
func (t *OTelTracer) TracerProvider() trace.TracerProvider
```

返回底层 OpenTelemetry 跟踪器提供程序。

### [`Tracer`](https://reference.langchain.com/go/langsmith/OTelTracer/Tracer) {#member-Tracer-1}

```go
func (t *OTelTracer) Tracer(name string) trace.Tracer
```

从底层 OpenTelemetry 提供程序获取指定名称的跟踪器。

### [`Shutdown`](https://reference.langchain.com/go/langsmith/OTelTracer/Shutdown) {#member-Shutdown-2}

```go
func (t *OTelTracer) Shutdown(ctx context.Context) error
```

正常关闭 LangSmith OpenTelemetry 跟踪器。
