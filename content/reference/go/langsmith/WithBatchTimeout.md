---
title: "WithBatchTimeout"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/WithBatchTimeout"
status: "translated"
qualifiedName: "langsmith.WithBatchTimeout"
descriptionZh: "设置追踪数据批量导出的等待时间。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracer.go#L78"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func WithBatchTimeout(timeout time.Duration) OTelTracerOption
```

## 说明

设置追踪数据批量导出的等待时间。

选项传给 OpenTelemetry 批量 span 处理器。未指定时，LangSmith 跟踪器使用 1 秒。

## 参数 {#parameters}

### `timeout` {#timeout}

`time.Duration`：批量 span 处理器的等待时长。
