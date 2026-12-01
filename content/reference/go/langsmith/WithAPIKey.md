---
title: "WithAPIKey"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/WithAPIKey"
status: "translated"
qualifiedName: "langsmith.WithAPIKey"
descriptionZh: "设置 OpenTelemetry 跟踪器使用的 LangSmith API 密钥。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracer.go#L41"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func WithAPIKey(apiKey string) OTelTracerOption
```

## 说明

设置 OpenTelemetry 跟踪器使用的 LangSmith API 密钥。

此函数位于 `langsmith` 包，返回 `OTelTracerOption`；配置 REST 客户端时应使用 `option.WithAPIKey`。

## 参数 {#parameters}

### `apiKey` {#apiKey}

`string`：用于向 LangSmith 导出 span 的 API 密钥。
