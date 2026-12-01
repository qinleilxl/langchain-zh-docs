---
title: "WithProjectName"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/WithProjectName"
status: "translated"
qualifiedName: "langsmith.WithProjectName"
descriptionZh: "设置 OpenTelemetry span 导出的 LangSmith 项目名称。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracer.go#L48"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func WithProjectName(projectName string) OTelTracerOption
```

## 说明

设置 OpenTelemetry span 导出的 LangSmith 项目名称。

项目名称与 `WithAddress` 指定的智能体环境不能同时配置。若未显式指定项目或智能体环境，由相应环境变量确定目标；如仍没有目标，则使用 `default` 项目。

## 参数 {#parameters}

### `projectName` {#projectName}

`string`：接收追踪数据的 LangSmith 项目名称。
