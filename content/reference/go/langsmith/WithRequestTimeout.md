---
title: "WithRequestTimeout"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/WithRequestTimeout"
status: "translated"
qualifiedName: "option.WithRequestTimeout"
descriptionZh: "设置每次请求尝试的超时时间。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/option/requestoption.go#L255"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go/option`。

## 签名

```go
func WithRequestTimeout(dur time.Duration) RequestOption
```

## 说明

设置每次请求尝试的超时时间。

此函数位于 `option` 包。它设置的是单次尝试的超时，宜短于上下文的截止时间；上下文的时间限制覆盖所有重试。

## 参数 {#parameters}

### `dur` {#dur}

`time.Duration`：单次请求尝试允许的时长。

## 返回值

返回用于设置单次请求超时的请求选项。
