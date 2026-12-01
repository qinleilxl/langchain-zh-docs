---
title: "DefaultClientOptions"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/DefaultClientOptions"
status: "translated"
qualifiedName: "langsmith.DefaultClientOptions"
descriptionZh: "为新客户端生成默认请求选项。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/client.go#L58"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func DefaultClientOptions() []option.RequestOption
```

## 说明

为新客户端生成默认请求选项。

按优先级从低到高依次应用 SDK 默认选项、LangSmith 配置文件中所选配置项的选项，以及环境变量中的值。同一项设置由后应用的选项覆盖。

读取 `LANGSMITH_API_KEY`、`LANGSMITH_ENDPOINT`、`LANGSMITH_TENANT_ID` 和 `LANGSMITH_WORKSPACE_ID`。若后两个变量都设置，工作区 ID 优先。若设置了 `LANGCHAIN_CUSTOM_HEADERS`，也会逐行读取其中的 `名称: 值` 请求头。

通过 [`NewClient`](https://reference.langchain.com/go/langsmith/NewClient) 构造的客户端会在这些默认选项之后应用调用方显式传入的选项。

## 返回值

返回用于初始化客户端的请求选项切片。
