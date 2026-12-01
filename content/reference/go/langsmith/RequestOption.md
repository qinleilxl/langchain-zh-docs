---
title: "RequestOption"
kind: "type"
source: "https://reference.langchain.com/go/langsmith/RequestOption"
status: "translated"
qualifiedName: "option.RequestOption"
descriptionZh: "定义 LangSmith Go SDK 的函数式请求选项。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/option/requestoption.go#L23"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go/option`。

## 签名

```go
type RequestOption = requestconfig.RequestOption
```

## 说明

定义 LangSmith Go SDK 的函数式请求选项。

在 Go 代码中通过 `github.com/langchain-ai/langsmith-go/option` 导入，再用 `option.RequestOption` 引用。可以在创建客户端或子服务时设置选项，也可以为单次方法调用传入选项。

有关选项的使用方式，参见[请求选项](https://pkg.go.dev/github.com/langchain-ai/langsmith-go#readme-requestoptions)。
