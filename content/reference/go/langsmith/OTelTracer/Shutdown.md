---
title: "Shutdown"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/OTelTracer/Shutdown"
status: "translated"
qualifiedName: "langsmith.OTelTracer.Shutdown"
descriptionZh: "正常关闭 LangSmith OpenTelemetry 跟踪器。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracer.go#L265"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (t *OTelTracer) Shutdown(ctx context.Context) error
```

## 说明

正常关闭 LangSmith OpenTelemetry 跟踪器。

由 [`NewOTel`](https://reference.langchain.com/go/langsmith/NewOTel) 创建时，只关闭 LangSmith 的 span 处理器；由 [`NewOTelTracer`](https://reference.langchain.com/go/langsmith/NewOTelTracer) 创建时，关闭整个 `TracerProvider`。该方法为关闭操作设置 10 秒的上下文超时；若调用方的上下文有更早的截止时间，则继续使用更早的截止时间。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制关闭操作的上下文。

## 返回值

返回关闭过程中产生的错误；成功时返回 `nil`。
