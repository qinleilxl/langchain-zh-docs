---
title: "Get"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/Get"
status: "translated"
qualifiedName: "langsmith.OnlineEvaluatorService.Get"
descriptionZh: "按评估器 ID 获取单个在线评估器。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/onlineevaluator.go#L49"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *OnlineEvaluatorService) Get(ctx context.Context, evaluatorID string, opts ...option.RequestOption) (res *OnlineEvaluator, err error)
```

## 说明

按评估器 ID 获取单个在线评估器。

响应包含该在线评估器及服务端返回的关联运行规则。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `evaluatorID` {#evaluatorID}

`string`：要操作的评估器 ID。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
