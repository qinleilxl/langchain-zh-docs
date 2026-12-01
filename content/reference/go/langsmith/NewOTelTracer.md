---
title: "NewOTelTracer"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/NewOTelTracer"
status: "translated"
qualifiedName: "langsmith.NewOTelTracer"
descriptionZh: "创建自有跟踪器提供程序的 LangSmith OpenTelemetry 跟踪器。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracer.go#L137"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func NewOTelTracer(opts ...OTelTracerOption) (*OTelTracer, error)
```

## 说明

创建自有跟踪器提供程序的 LangSmith OpenTelemetry 跟踪器。

该函数创建新的 `TracerProvider`，注册 LangSmith span 处理器，将新提供程序设为全局 OpenTelemetry 跟踪器提供程序，并设置 Trace Context 和 Baggage 传播。

需要显式提供 API 密钥，或通过 `LANGSMITH_API_KEY` 读取密钥。如果要与其他库共用已有提供程序，请使用 [`NewOTel`](https://reference.langchain.com/go/langsmith/NewOTel)。

## 参数 {#parameters}

### `opts` {#opts}

`...OTelTracerOption`：用于配置 LangSmith 导出器和新提供程序的选项。

## 返回值

返回新建的 `*OTelTracer`，或在配置与初始化失败时返回错误。
