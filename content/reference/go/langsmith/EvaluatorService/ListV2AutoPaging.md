---
title: "ListV2AutoPaging"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/EvaluatorService/ListV2AutoPaging"
status: "translated"
qualifiedName: "langsmith.EvaluatorService.ListV2AutoPaging"
descriptionZh: "列出工作区运行规则并自动请求后续页。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/evaluator.go#L85"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *EvaluatorService) ListV2AutoPaging(ctx context.Context, query EvaluatorListV2Params, opts ...option.RequestOption) *pagination.ItemsCursorGetPaginationAutoPager[Rule]
```

## 说明

列出工作区运行规则并自动请求后续页。

规则先按 `updated_at`、再按 `id` 降序排列。多个过滤条件按 AND 组合。请求后续页时保持过滤条件不变，原样传入 `next_cursor`。并发更新可能影响后续页结果。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：控制请求取消和截止时间的上下文。

### `query` {#query}

[`EvaluatorListV2Params`](https://reference.langchain.com/go/langsmith/EvaluatorListV2Params)：筛选、分页或其他 URL 查询参数。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用于此次操作的请求选项。

## 返回值

返回 `Rule` 的自动分页迭代器。
