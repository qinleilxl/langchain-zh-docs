---
title: "NewTraceStreamingService"
kind: "function"
source: "https://reference.langchain.com/go/langsmith/NewTraceStreamingService"
status: "translated"
qualifiedName: "langsmith.NewTraceStreamingService"
descriptionZh: "创建流式追踪服务，为其请求设置默认选项。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/tracestreaming.go#L33"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func NewTraceStreamingService(opts ...option.RequestOption) (r *TraceStreamingService)
```

## 说明

创建流式追踪服务，为其请求设置默认选项。

服务级选项在父客户端选项（如有）之后应用，在单个请求显式传入的选项之前应用。

## 参数 {#parameters}

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：应用到该服务每个请求的选项。

## 返回值

返回初始化后的 `*TraceStreamingService`。
