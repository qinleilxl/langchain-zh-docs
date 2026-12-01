---
title: "BulkDelete"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/BulkDelete"
status: "translated"
qualifiedName: "langsmith.OnlineEvaluatorService.BulkDelete"
descriptionZh: "按 ID 批量删除在线评估器。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/onlineevaluator.go#L117"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *OnlineEvaluatorService) BulkDelete(ctx context.Context, body OnlineEvaluatorBulkDeleteParams, opts ...option.RequestOption) (res *BulkDeleteEvaluatorsResponse, err error)
```

## 说明

按 ID 批量删除在线评估器。

结果逐项记录成功或失败。即使已收到响应，也应检查其中每个评估器的删除状态。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `body` {#body}

[`OnlineEvaluatorBulkDeleteParams`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorBulkDeleteParams)：要删除的评估器 ID 等批量删除参数。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
