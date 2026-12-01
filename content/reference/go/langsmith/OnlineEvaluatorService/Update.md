---
title: "Update"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/Update"
status: "translated"
qualifiedName: "langsmith.OnlineEvaluatorService.Update"
descriptionZh: "更新现有在线评估器的名称、LLM 配置或代码配置。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/onlineevaluator.go#L62"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *OnlineEvaluatorService) Update(ctx context.Context, evaluatorID string, body OnlineEvaluatorUpdateParams, opts ...option.RequestOption) (res *UpdateOnlineEvaluatorResponse, err error)
```

## 说明

更新现有在线评估器的名称、LLM 配置或代码配置。

如果代码评估器的构建状态为 `ENQUEUED` 或 `BUILDING`，服务端返回 HTTP 409。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `evaluatorID` {#evaluatorID}

`string`：要操作的评估器 ID。

### `body` {#body}

[`OnlineEvaluatorUpdateParams`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorUpdateParams)：要更新的评估器属性。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
