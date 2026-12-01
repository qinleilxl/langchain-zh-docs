---
title: "Spend"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/OnlineEvaluatorService/Spend"
status: "translated"
qualifiedName: "langsmith.OnlineEvaluatorService.Spend"
descriptionZh: "返回指定 7 天内在线 LLM 评估器的每日支出。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/onlineevaluator.go#L129"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *OnlineEvaluatorService) Spend(ctx context.Context, query OnlineEvaluatorSpendParams, opts ...option.RequestOption) (res *GetOnlineEvaluatorSpendResponse, err error)
```

## 说明

返回指定 7 天内在线 LLM 评估器的每日支出。

可按评估器、资源或运行规则分组。`group_by`、`evaluator_id`、`session_id` 和 `dataset_id` 必须且只能指定一个。

使用 `group_by` 时，还可指定 `resource_id`、`type`、`feedback_key`、`tag_value_id` 和 `agent_id`，缩小聚合统计的范围。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `query` {#query}

[`OnlineEvaluatorSpendParams`](https://reference.langchain.com/go/langsmith/OnlineEvaluatorSpendParams)：支出的查询区间、分组方式和筛选条件。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。
