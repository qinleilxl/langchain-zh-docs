---
title: "WithProfile"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/WithProfile"
status: "translated"
qualifiedName: "langsmith.WithProfile"
descriptionZh: "为一个客户端选择 LangSmith 配置文件中的指定配置项。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/config.go#L240"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func WithProfile(profileName string) option.RequestOption
```

## 说明

为一个客户端选择 LangSmith 配置文件中的指定配置项。

对该客户端而言，效果类似于用 `LANGSMITH_PROFILE` 选择配置项，但此选项不会修改进程级环境变量。

## 参数 {#parameters}

### `profileName` {#profileName}

`string`：LangSmith 配置文件中的配置项名称。

## 返回值

返回可传入客户端构造函数的请求选项。
