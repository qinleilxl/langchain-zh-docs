---
title: "NewOTel"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/NewOTel"
status: "translated"
qualifiedName: "langsmith.NewOTel"
descriptionZh: "在现有 OpenTelemetry 跟踪器提供程序中注册 LangSmith 导出器。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracer.go#L107"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func NewOTel(tp *sdktrace.TracerProvider, opts ...OTelTracerOption) (*OTelTracer, error)
```

## 说明

在现有 OpenTelemetry 跟踪器提供程序中注册 LangSmith 导出器。

调用方须传入非空的 `TracerProvider`。该函数在已有提供程序上注册一个 LangSmith 批量 span 处理器，不会接管提供程序本身。如果要新建独立的提供程序，使用 [`NewOTelTracer`](https://reference.langchain.com/go/langsmith/NewOTelTracer)。

需要 API 密钥，可通过 `langsmith.WithAPIKey` 传入，或设置 `LANGSMITH_API_KEY`。以下原始示例演示如何把 LangSmith 导出器接入已有的 OpenTelemetry 提供程序。

## 示例

```go
tp := sdktrace.NewTracerProvider()
defer tp.Shutdown(context.Background())
otel.SetTracerProvider(tp)

ls, err := langsmith.NewOTel(tp,
	langsmith.WithAPIKey("your-api-key"),
	langsmith.WithProjectName("my-project"),
)
if err != nil {
	log.Fatal(err)
}
defer ls.Shutdown(context.Background())
```

## 参数 {#parameters}

### `tp` {#tp}

[`*sdktrace.TracerProvider`](https://pkg.go.dev/go.opentelemetry.io/otel/sdk/trace#TracerProvider)：已创建的 OpenTelemetry SDK 跟踪器提供程序。

### `opts` {#opts}

`...OTelTracerOption`：用于配置 LangSmith 导出器的选项。

## 返回值

返回包装给定提供程序的 `*OTelTracer`；如果提供程序为空、缺少密钥、配置冲突或导出器创建失败，则返回错误。
