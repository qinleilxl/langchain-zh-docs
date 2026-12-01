---
title: "WithBaseURL"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/WithBaseURL"
status: "translated"
qualifiedName: "option.WithBaseURL"
descriptionZh: "设置客户端请求使用的基础 URL。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/option/requestoption.go#L28"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go/option`。

## 签名

```go
func WithBaseURL(base string) RequestOption
```

## 说明

设置客户端请求使用的基础 URL。

此函数位于 `option` 包。只使用可信的基础 URL。若 URL 含有非空路径且不以斜杠结尾，选项会补上结尾的斜杠。

## 参数 {#parameters}

### `base` {#base}

`string`：可信服务的基础 URL。

## 返回值

返回请求选项；若基础 URL 解析失败，应用该选项时会返回错误。
